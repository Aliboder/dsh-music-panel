// 仅适配 paper-shaders-react 的 ShaderMount。预览的两个纯色着色器可以离屏绘制，
// 复用原始顶点、片元程序以及 Folia 的音频响应。播放器本身仍用 vendor 的 DOM 挂载。
import { ShaderMount as NativeMount } from '@paper-design/shaders'
import { vertexShaderSource } from '../../../../vendor/paper-shaders/dist/vertex-shader.js'
export { emptyPixel } from '@paper-design/shaders'

// 独立函数作为 Worker 入口，不引用主线程变量。只接受 MeshGradient 和 Dithering 的
// 标量、颜色及调色板，带图片等其它类型的着色器由原挂载处理。
function drawPreview() {
  let gl, program
  const locations = new Map()
  function write(name, value) {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
    const location = locations.get(name)
    if (location === null) return
    if (typeof value === 'number') gl.uniform1f(location, value)
    else gl.uniform4fv(location, Array.isArray(value[0]) ? value.flat() : value)
  }
  self.onmessage = ({ data }) => {
    if (data.canvas) {
      gl = data.canvas.getContext('webgl2', data.attributes)
      if (!gl) throw Error('WebGL2 preview unavailable')
      data.canvas.addEventListener('webglcontextlost', () => self.postMessage('lost'))
      program = gl.createProgram()
      for (const [type, source] of [[gl.VERTEX_SHADER, data.vertex], [gl.FRAGMENT_SHADER, data.fragment]]) {
        const shader = gl.createShader(type)
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
        gl.deleteShader(shader)
      }
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW)
      gl.enableVertexAttribArray(0)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    }
    if (data.size) {
      const [width, height, scale] = data.size
      gl.canvas.width = width
      gl.canvas.height = height
      gl.viewport(0, 0, width, height)
      gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), width, height)
      write('u_pixelRatio', scale)
    }
    for (const key in data.uniforms) write(key, data.uniforms[key])
    write('u_time', data.time)
    gl.drawArrays(gl.TRIANGLES, 0, 6)
    self.postMessage('drawn')
  }
}

export class ShaderMount {
  constructor(parent, fragment, uniforms, attributes, speed = 0, frame = 0, minRatio, maxPixels, mipmaps) {
    if (!parent.closest('.mp-folia-studio') || !('u_pxSize' in uniforms || 'u_distortion' in uniforms)
        || !HTMLCanvasElement.prototype.transferControlToOffscreen || typeof Worker !== 'function') {
      return new NativeMount(...arguments)
    }
    const canvas = document.createElement('canvas')
    let worker, initial, native
    const values = { ...uniforms }
    let pending = { ...uniforms }
    let size, previous, raf, busy = false, visible = true, disposed = false
    const schedule = () => {
      if ((size || !initial) && !busy && !raf && !disposed && !native && visible && !document.hidden) raf = requestAnimationFrame(tick)
    }
    const tick = now => {
      raf = 0
      if (!visible || document.hidden) return
      if (previous != null) frame += (now - previous) * speed
      previous = now
      // 最多一帧在途。着色器编译或 GPU 较慢时只发最新的参数，避免积压。
      busy = true
      worker.postMessage({ ...initial, size, uniforms: pending, time: frame / 1000 }, initial ? [initial.canvas] : [])
      initial = size = undefined
      pending = {}
    }
    const measure = () => {
      // 保持原始布局坐标、像素颗粒和宽高比，只为实际显示的预览分配像素。
      const rect = parent.getBoundingClientRect()
      if (!rect.width || !rect.height || !parent.clientWidth) return
      const ratio = Math.min(devicePixelRatio, Math.sqrt(maxPixels / (rect.width * rect.height)))
      const width = Math.max(1, Math.round(rect.width * ratio))
      size = [width, Math.max(1, Math.round(rect.height * ratio)), width / parent.clientWidth]
      schedule()
    }
    const resume = () => { previous = undefined; if (visible && !document.hidden) measure() }
    const observer = new ResizeObserver(measure)
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume() })
    const stop = () => {
      observer.disconnect()
      view.disconnect()
      document.removeEventListener('visibilitychange', resume)
      if (raf) cancelAnimationFrame(raf)
      worker?.terminate()
      canvas.remove()
      delete parent.paperShaderMount
    }
    const fallback = () => {
      if (disposed || native) return
      stop()
      native = new NativeMount(parent, fragment, values, attributes, speed, frame, minRatio, maxPixels, mipmaps)
    }
    try {
      const url = URL.createObjectURL(new Blob(['(', drawPreview.toString(), ')()'], { type: 'text/javascript' }))
      try { worker = new Worker(url) } finally { URL.revokeObjectURL(url) }
      initial = { canvas: canvas.transferControlToOffscreen(), vertex: vertexShaderSource, fragment, attributes }
    } catch {
      stop()
      return new NativeMount(...arguments)
    }
    worker.onerror = event => { event.preventDefault(); fallback() }
    worker.onmessage = ({ data }) => {
      if (data === 'lost') return fallback()
      busy = false
      if (!canvas.dataset.studioShader) canvas.dataset.studioShader = 'ready'
      if (speed || size || Object.keys(pending).length) schedule()
    }
    canvas.style.cssText = 'display:block;width:100%;height:100%;contain:strict'
    parent.prepend(canvas)
    parent.paperShaderMount = this
    observer.observe(parent)
    view.observe(parent)
    document.addEventListener('visibilitychange', resume)
    this.setSpeed = next => {
      if (native) return native.setSpeed(next)
      if (!speed) previous = undefined
      speed = next
      if (speed) schedule()
    }
    this.setFrame = next => {
      if (native) return native.setFrame(next)
      frame = next
      previous = undefined
      schedule()
    }
    this.setUniforms = this.setUniformValues = patch => {
      if (native) return native.setUniforms(patch)
      for (const key in patch) {
        if (values[key] === patch[key]) continue
        pending[key] = values[key] = patch[key]
        schedule()
      }
    }
    this.setMaxPixelCount = count => {
      if (native) return native.setMaxPixelCount(count)
      if (maxPixels !== count) { maxPixels = count; measure() }
    }
    this.setMinPixelRatio = ratio => { if (native) native.setMinPixelRatio(ratio) }
    this.dispose = () => {
      disposed = true
      if (native) native.dispose()
      else stop()
    }
  }
}
