/**
 * dsh-app 转发时会丢掉 Content-Length。即使有 206 和 Content-Range，
 * Electron 也会把 seekable 置空。只让本机的 DSH 媒体元素按临时地址读这一首。
 * 来源、音质、账号和外部请求仍由原来的 /online/stream 路由决定。
 */
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:http'
import { parseRangeHeader } from '../../../vendor/folia-hifi/sourceBridge.cjs'

const ORIGIN = 'dsh-app://app'
const CHUNK = 4 * 1024 * 1024
const IDLE_MS = 6 * 60 * 60 * 1000

export function createDesktopMedia(serve) {
  const tracks = new Map()
  const owners = new Map()
  let server = null
  let opening = null
  let timer = null

  function clear() {
    owners.clear()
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
      const parsed = parseRangeHeader(range, track.size)
      if (!parsed || parsed.unsatisfiable) {
        res.setHeader('content-range', 'bytes */' + track.size)
        return stop(416)
      }
      const start = parsed.start
      const end = Math.min(parsed.end, start + CHUNK - 1)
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
        if (server !== instance) {
          instance.close()
          return resolve(null)
        }
        instance.unref()
        touch()
        resolve(instance)
      })
    })
    return opening
  }

  // 在读配置、查缓存或请求音源之前绑定本次探测的归属。撤销也要覆盖
  // 正在等网络的请求，以及等待本地监听启动、尚未进入 tracks 的地址。
  function prepareOffer(req, provider, id) {
    const after = Number(req.headers['x-music-seek-after'])
    if (req.method !== 'GET' || !Number.isSafeInteger(after) || after < 0) return
    if (!owners.has(provider)) owners.set(provider, Symbol())
    const owner = owners.get(provider)
    return async function offer(headers, quality) {
      const size = Number(headers['x-music-total-bytes'])
      if (owners.get(provider) !== owner || !Number.isSafeInteger(size) ||
          size <= after || headers['x-music-preview'] === '1') return
      const instance = await listen()
      if (!instance || server !== instance || !instance.listening || owners.get(provider) !== owner) return
      const path = '/media/' + randomBytes(24).toString('hex')
      if (tracks.size >= 16) tracks.delete(tracks.keys().next().value)
      tracks.set(path, { provider, id, quality, size, type: headers['content-type'], used: Date.now() })
      touch()
      headers['x-music-seek-url'] = 'http://127.0.0.1:' + instance.address().port + path
      headers['cache-control'] = 'no-store'
    }
  }

  function dropProvider(provider) {
    owners.delete(provider)
    for (const [path, track] of tracks) if (track.provider === provider) tracks.delete(path)
  }
  return { prepareOffer, clear, dropProvider }
}
