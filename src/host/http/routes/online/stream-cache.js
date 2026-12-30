/**
 * 一首歌在一个音质档上的 CDN 地址缓存（几分钟）。
 *
 * 媒体元素每次拖动都会重新请求字节范围；每请求一次都去问平台，Chromium 会看到一个
 * 「换了地址的资源」，可能就不认 Range 了。Folia 的元素始终对着同一个稳定 CDN 地址，
 * 这里也是同样的做法。
 *
 * 读写走方法而不是裸 Map：过期与「空地址不缓存」的判断只有一处。
 */

/** @param {{ttlMs?: number, now?: () => number}} [options] */
export function createStreamUrlCache(options = {}) {
  const ttlMs = Number(options.ttlMs) > 0 ? Number(options.ttlMs) : 4 * 60 * 1000
  const now = typeof options.now === 'function' ? options.now : Date.now
  const entries = new Map()
  const pending = new Map()

  function key(provider, id, quality) {
    return provider + ':' + id + ':' + quality
  }

  /** 还在有效期、且地址非空的才返回；过期的顺手删掉。 */
  function get(provider, id, quality) {
    const stamp = key(provider, id, quality)
    const entry = entries.get(stamp)
    if (entry === undefined) return null
    if (now() - entry.at >= ttlMs || entry.stream.url === '') {
      entries.delete(stamp)
      return null
    }
    return entry.stream
  }

  /** 地址为空的不记：否则一次失败会把后面 4 分钟都钉在空地址上。 */
  function remember(provider, id, quality, stream) {
    if (stream === null || typeof stream !== 'object' || typeof stream.url !== 'string' || stream.url === '') return
    entries.set(key(provider, id, quality), { stream, at: now() })
    if (entries.size > 64) entries.delete(entries.keys().next().value)
  }

  // 预取和点播共用一次平台解析。清理、注销后，迟到的旧凭据不能写回。
  function resolve(provider, id, quality, loader) {
    const stamp = key(provider, id, quality)
    const cached = get(provider, id, quality)
    if (cached) return Promise.resolve(cached)
    if (pending.has(stamp)) return pending.get(stamp)
    const request = Promise.resolve().then(loader).then(stream => {
      if (pending.get(stamp) === request) remember(provider, id, quality, stream)
      return stream
    }).finally(() => {
      if (pending.get(stamp) === request) pending.delete(stamp)
    })
    pending.set(stamp, request)
    return request
  }

  function drop(provider, id, quality, failed) {
    const stamp = key(provider, id, quality)
    // 主动续签会取消本档的旧解析。失败回报只能撤销它实际用过的那一份。
    if (failed !== undefined && entries.get(stamp)?.stream !== failed) return
    entries.delete(stamp)
    if (failed === undefined) pending.delete(stamp)
  }

  function size() {
    return entries.size
  }

  function dropProvider(provider) {
    for (const stamp of pending.keys()) {
      if (stamp.startsWith(provider + ':')) pending.delete(stamp)
    }
    for (const stamp of entries.keys()) {
      if (stamp.startsWith(provider + ':')) entries.delete(stamp)
    }
  }

  function clear() {
    pending.clear()
    entries.clear()
  }

  return { key, get, remember, drop, dropProvider, size, resolve, clear }
}
