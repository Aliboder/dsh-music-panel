/**
 * 系统卡片的封面流水线：把一首歌变成系统能加载的 artwork 条目。
 *
 * 三条规则（前两条是踩过的坑）：
 *  - `data:` 与本地内嵌封面可以原样交给系统；
 *  - 在线代理 URL 不行：系统图片加载器取不到代理地址（实测即使返回 200 image/jpg 也不显示），
 *    必须先 fetch 成 blob、缩到最长边 512、转 JPEG data URL 再交出去；
 *  - 抓图延迟 1.5 秒开始，避免和起播抢带宽；换歌取消上一次；按源缓存最多 24 张。
 *
 * 对外只有三件事：`read`（现在能交什么）、`schedule`（需要抓图时安排）、`cancel`。
 * 调用方（media-session）不需要知道缓存、去重、取消这些细节。
 */
function createMediaArtwork(deps) {
  var MAX_EDGE = 512
  var DELAY_MS = 1500
  var CACHE_MAX = 24

  /** 每次 cancel/schedule 递增：回调据此丢弃「已经换歌了」的迟到结果。 */
  var token = 0
  var timer = 0
  var controller = null
  var cache = new Map()

  /** 一首歌的封面源（绝对 URL），没有图时返回 ''。 */
  function srcOf(item) {
    if (item === null || typeof item !== 'object') return ''
    var src = typeof trackCoverSrc === 'function'
      ? trackCoverSrc(item)
      : item.hasCover === true && item.path ? coverUrl(item.path) : ''
    if (typeof src !== 'string' || src === '') return ''
    try { return new URL(src, window.location.href).href } catch (error) { return src }
  }

  /** 系统能自己加载的封面：data URL，或本地内嵌封面（走 /music/cover 路由）。 */
  function directOf(item, src) {
    return /^data:/i.test(src) || (!item.onlineProvider && item.hasCover === true)
  }

  /** 现在能交给系统什么：已缓存 / 可直接用 → 给条目；否则 pending，等 schedule 抓完回调。 */
  function read(item) {
    var src = srcOf(item)
    if (src === '') return { list: [], pending: false }
    if (directOf(item, src)) return { list: [{ src: src, sizes: '512x512' }], pending: false }
    var cached = cache.get(src)
    if (cached !== undefined) return { list: [cached], pending: false }
    return { list: [], pending: true }
  }

  function cancel() {
    token += 1
    if (timer !== 0) {
      window.clearTimeout(timer)
      timer = 0
    }
    if (controller !== null) {
      try { controller.abort() } catch (error) { /* 已经结束 */ }
      controller = null
    }
  }

  function remember(src, entry) {
    cache.delete(src)
    cache.set(src, entry)
    while (cache.size > CACHE_MAX) {
      var oldest = cache.keys().next().value
      if (oldest === undefined) break
      cache.delete(oldest)
    }
  }

  function imageFromBlob(blob) {
    if (typeof createImageBitmap === 'function') {
      return createImageBitmap(blob).then(function (bitmap) {
        return {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          close: function () { if (typeof bitmap.close === 'function') bitmap.close() },
        }
      })
    }
    return new Promise(function (resolve, reject) {
      var objectUrl = URL.createObjectURL(blob)
      var image = new Image()
      image.onload = function () {
        resolve({
          source: image,
          width: image.naturalWidth || image.width,
          height: image.naturalHeight || image.height,
          close: function () { URL.revokeObjectURL(objectUrl) },
        })
      }
      image.onerror = function () {
        URL.revokeObjectURL(objectUrl)
        reject(new Error('封面解码失败'))
      }
      image.src = objectUrl
    })
  }

  /** blob → 最长边 512 的 JPEG data URL（系统图片加载器只可靠支持这个）。 */
  async function entryFromBlob(blob) {
    var image = await imageFromBlob(blob)
    try {
      var width = Number(image.width) || 0
      var height = Number(image.height) || 0
      if (width <= 0 || height <= 0) throw new Error('空封面')
      var scale = Math.min(1, MAX_EDGE / Math.max(width, height))
      var canvasWidth = Math.max(1, Math.round(width * scale))
      var canvasHeight = Math.max(1, Math.round(height * scale))
      var canvas = document.createElement('canvas')
      canvas.width = canvasWidth
      canvas.height = canvasHeight
      var context = canvas.getContext('2d')
      if (context === null) throw new Error('没有 canvas')
      context.drawImage(image.source, 0, 0, canvasWidth, canvasHeight)
      return {
        src: canvas.toDataURL('image/jpeg', 0.86),
        sizes: String(canvasWidth) + 'x' + String(canvasHeight),
      }
    } finally {
      if (typeof image.close === 'function') image.close()
    }
  }

  /** 安排一次抓图；成功且仍是同一首歌时，把图交给调用方重新发布卡片。 */
  function schedule(item, key) {
    cancel()
    var mine = token
    var src = srcOf(item)
    if (src === '') return
    timer = window.setTimeout(function () {
      timer = 0
      if (mine !== token || deps.currentKey() !== key) return
      var abort = typeof AbortController === 'function' ? new AbortController() : null
      controller = abort
      var timeout = window.setTimeout(function () {
        if (abort !== null) {
          try { abort.abort() } catch (error) { /* 已经结束 */ }
        }
      }, 12000)
      fetch(src, {
        credentials: 'include',
        ...(abort === null ? {} : { signal: abort.signal }),
      })
        .then(function (response) {
          if (response.ok !== true) throw new Error('封面 HTTP ' + response.status)
          return response.blob()
        })
        .then(entryFromBlob)
        .then(function (entry) {
          if (mine !== token || deps.currentKey() !== key) return
          remember(src, entry)
          try { deps.publish(item, entry) } catch (error) { /* 卡片写入失败不影响播放 */ }
        })
        .catch(function () {
          // 抓不到就保留「没有封面」的卡片：把系统加载不了的 URL 交出去只会更糟。
        })
        .finally(function () {
          window.clearTimeout(timeout)
          if (controller === abort) controller = null
        })
    }, DELAY_MS)
  }

  return { read: read, schedule: schedule, cancel: cancel, srcOf: srcOf }
}
