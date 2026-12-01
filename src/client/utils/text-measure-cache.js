/** Ported from Folia src/utils/textMeasureCache.ts. */
function mpRememberBounded(cache, key, value, limit) {
  if (!cache.has(key) && cache.size >= limit) {
    var oldest = cache.keys().next()
    if (!oldest.done) cache.delete(oldest.value)
  }
  cache.set(key, value)
  return value
}

function mpMeasurePrefixOffsets(graphemes, measurePrefix) {
  var offsets = new Array(graphemes.length + 1)
  offsets[0] = 0
  for (var count = 1; count <= graphemes.length; count += 1) {
    offsets[count] = measurePrefix(graphemes.slice(0, count).join(''), count, offsets[count - 1])
  }
  return offsets
}
