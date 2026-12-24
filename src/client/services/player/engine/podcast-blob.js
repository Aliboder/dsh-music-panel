/**
 * DSH 的大响应不能整段 response.blob()，代理 URL 又不能可靠地跳到未缓冲处。
 * 播客用同一条 Host 地址顺序取段，最后只给媒体元素一个完整的本地 Blob。
 */
var MP_PODCAST_PART_BYTES = 8 * 1024 * 1024

function podcastByteRange(start, total) {
  var end = start + MP_PODCAST_PART_BYTES - 1
  return 'bytes=' + start + '-' + (total === null ? end : Math.min(end, total - 1))
}

async function readPodcastBlob(url, response, signal, failure, onProgress) {
  var type = response.headers.get('content-type') || ''
  var total = mpStreamTotalBytes(response.headers)
  var parts = []
  var offset = 0
  while (true) {
    if (signal && signal.aborted) {
      if (response.body) response.body.cancel().catch(function () {})
      return null
    }
    if (!response.ok) throw await failure(response)
    var partial = response.status === 206
    var length = total
    if (partial) {
      var range = /^bytes (\d+)-(\d+)\/(\d+)$/i.exec(response.headers.get('content-range') || '')
      if (!range || Number(range[1]) !== offset || Number(range[2]) < offset ||
          Number(range[2]) >= total || Number(range[3]) !== total) {
        if (response.body) response.body.cancel().catch(function () {})
        throw new Error('Invalid podcast Content-Range')
      }
      length = Number(range[2]) - offset + 1
    } else if (offset !== 0 || response.status !== 200) {
      // 后续请求若又从头返回，绝不能把重复的开头接到已下载的字节后面。
      if (response.body) response.body.cancel().catch(function () {})
      throw new Error('Unexpected podcast range response')
    }

    var start = offset
    if (length !== null && length <= MP_PODCAST_PART_BYTES) {
      var part = await response.blob()
      parts.push(part)
      offset += part.size
    } else {
      // 有些 CDN 忽略 Range，或没有声明长度。沿用这次响应，分批交给 Blob 存储。
      var reader = response.body.getReader()
      var batch = []
      var bytes = 0
      while (true) {
        var chunk = await reader.read()
        if (!chunk.done) {
          batch.push(chunk.value)
          bytes += chunk.value.byteLength
        }
        if (bytes >= MP_PODCAST_PART_BYTES || chunk.done && bytes > 0) {
          parts.push(new Blob(batch))
          offset += bytes
          batch = []
          bytes = 0
          if (total !== null) onProgress(offset / total)
        }
        if (chunk.done) break
      }
    }
    if (offset === start || length !== null && offset - start !== length) {
      throw new Error('Incomplete podcast response')
    }
    if (signal && signal.aborted) return null
    if (!partial || offset === total) return new Blob(parts, { type: type })
    onProgress(offset / total)
    response = await fetch(url, { signal: signal, headers: { Range: podcastByteRange(offset, total) } })
  }
}
