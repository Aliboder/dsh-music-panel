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
  var entry = bucket[source]
  return entry && onlineSessionCurrent(entry.owner) ? entry.value : null
}

function p3PageCacheSet(kind, source, value, owner) {
  if (!owner || !onlineSessionCurrent(owner) || owner.provider !== source) return
  var data = p3PageData.get()
  var bucket = Object.assign({}, data && data[kind] ? data[kind] : {})
  bucket[source] = { owner: owner, value: value }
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

function p3AlbumsChanged(provider) {
  p3PageCacheDelete('userAlbums', provider)
  // 专辑收藏变更只刷新收藏专辑，不打断当前推荐、探索或另一平台。
  var session = onlineAccountSession(provider)
  session.albumVersion = (session.albumVersion || 0) + 1
  p3PageRefreshStore.set({ albumChange: (p3PageRefreshStore.get().albumChange || 0) + 1 })
}

function p3PageRefreshAll(source) {
  p3PageCacheDelete('discover', source)
  p3PageCacheDelete('explore', source)
  p3PageCacheDelete('userAlbums', source)
  p3PageRefreshStore.set({ version: p3PageRefreshStore.get().version + 1 })
}
