/**
 * 页面数据缓存与刷新广播。
 */


// 页面数据缓存（探索/推荐）：切到会话窗口再回来时组件会重新挂载，
// 有缓存就直接显示上次的内容；只有用户点「刷新」才重新请求——推荐内容是随机的，
// 自动重拉会把用户正在看的那一页换掉。
var p3PageData = createStore({ explore: {}, discover: {}, userAlbums: {} })

function p3PageCacheGet(kind, source) {
  var data = p3PageData.get()
  var bucket = data && data[kind] ? data[kind] : {}
  return bucket[source] || null
}

function p3PageCacheSet(kind, source, value) {
  var data = p3PageData.get()
  var bucket = Object.assign({}, data && data[kind] ? data[kind] : {})
  bucket[source] = value
  var next = Object.assign({}, data)
  next[kind] = bucket
  p3PageData.set(next)
}

function p3PageCacheDelete(kind, source) {
  var data = p3PageData.get()
  var bucket = data && data[kind] ? data[kind] : {}
  if (!Object.prototype.hasOwnProperty.call(bucket, source)) return
  var nextBucket = Object.assign({}, bucket)
  delete nextBucket[source]
  var next = Object.assign({}, data)
  next[kind] = nextBucket
  p3PageData.set(next)
}

// 手动刷新：清掉当前平台的页面缓存，并让已挂载的页面重读一次（版本号进依赖）。
var p3PageRefreshStore = createStore({ version: 0 })

function p3PageRefreshAll(source) {
  p3PageCacheDelete('discover', source)
  p3PageCacheDelete('explore', source)
  p3PageCacheDelete('userAlbums', source)
  p3PageRefreshStore.set({ version: p3PageRefreshStore.get().version + 1 })
}
