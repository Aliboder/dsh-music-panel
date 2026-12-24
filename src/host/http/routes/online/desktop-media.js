/**
 * dsh-app 转发时会丢掉 Content-Length。即使有 206 和 Content-Range，
 * Electron 也会把 seekable 置空。只让本机的 DSH 媒体元素按临时地址读这一首。
 * 来源、音质、账号和外部请求仍由原来的 /online/stream 路由决定。
 */
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:http'

const ORIGIN = 'dsh-app://app'
const CHUNK = 4 * 1024 * 1024
const IDLE_MS = 6 * 60 * 60 * 1000

export function createDesktopMedia(serve) {
  const tracks = new Map()
  let server = null
  let opening = null
  let timer = null

  function clear() {
    tracks.clear()
    clearTimeout(timer)
    const previous = server
    server = opening = null
    previous?.close()
    previous?.closeAllConnections()
  }

  function touch() {
    clearTimeout(timer)
    timer = setTimeout(clear, IDLE_MS)
    timer.unref()
  }

  async function respond(req, res) {
    const stop = (code) => { res.writeHead(code); res.end() }
    const track = tracks.get(req.url)
    if (!track || req.headers.host !== '127.0.0.1:' + req.socket.localPort ||
        req.headers.origin !== ORIGIN || Date.now() - track.used > IDLE_MS) return stop(404)
    res.setHeader('access-control-allow-origin', ORIGIN)
    res.setHeader('cache-control', 'no-store')
    if (req.method === 'OPTIONS') {
      res.setHeader('access-control-allow-methods', 'GET, HEAD')
      res.setHeader('access-control-allow-headers', 'Range')
      res.setHeader('access-control-allow-private-network', 'true')
      return stop(204)
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return stop(405)

    // Chromium 自己读容器索引决定字节起点。限制每次回传量，读取到末端时它会续取。
    const range = req.headers.range
    const headers = {}
    if (range !== undefined) {
      const match = /^bytes=(\d+)-(\d*)$/.exec(range)
      const start = Number(match?.[1])
      const end = Math.min(match?.[2] ? Number(match[2]) : track.size - 1, track.size - 1, start + CHUNK - 1)
      if (!Number.isSafeInteger(start) || start > end) {
        res.setHeader('content-range', 'bytes */' + track.size)
        return stop(416)
      }
      headers.range = 'bytes=' + start + '-' + end
    }
    track.used = Date.now()
    touch()
    // 不向现有路由传入回环请求的地址、Cookie 或其它自定义头。
    const params = new URLSearchParams({ provider: track.provider, id: track.id, quality: track.quality, direct: '1' })
    const url = new URL('/music/online/stream?' + params, 'http://localhost')
    try {
      await serve({ method: req.method, headers, url: url.pathname + url.search, desktopTrack: track }, res,
        { url, pathname: '/online/stream', params, method: req.method })
    } catch {
      if (!res.headersSent) stop(502)
      else res.destroy()
    }
  }

  function listen() {
    if (opening) return opening
    const instance = createServer(respond)
    server = instance
    opening = new Promise((resolve) => {
      instance.on('error', () => {
        if (server === instance) clear()
        resolve(null)
      })
      instance.once('close', () => resolve(null))
      instance.listen(0, '127.0.0.1', () => {
        instance.unref()
        resolve(instance)
      })
    })
    return opening
  }

  async function offer(req, headers, provider, id, quality) {
    const after = Number(req.headers['x-music-seek-after'])
    const size = Number(headers['x-music-total-bytes'])
    if (req.method !== 'GET' || !Number.isSafeInteger(after) || after < 0 ||
        !Number.isSafeInteger(size) || size <= after || headers['x-music-preview'] === '1') return
    const instance = await listen()
    if (!instance || server !== instance || !instance.listening) return
    const path = '/media/' + randomBytes(24).toString('hex')
    if (tracks.size >= 16) tracks.delete(tracks.keys().next().value)
    tracks.set(path, { provider, id, quality, size, type: headers['content-type'], used: Date.now() })
    touch()
    headers['x-music-seek-url'] = 'http://127.0.0.1:' + instance.address().port + path
    headers['cache-control'] = 'no-store'
  }

  function dropProvider(provider) {
    for (const [path, track] of tracks) if (track.provider === provider) tracks.delete(path)
  }
  return { offer, clear, dropProvider }
}
