// Folia services/visualizerImageAsset.ts 的 Blob 存储方式。DSH 的备份和清理以插件为界，
// 使用独立数据库。偏好只保存引用，运行时才给样式创建 URL。
var MP_IMAGE_SLOTS = {
  monetPortraitImage: 1, monetBackgroundImage: 1, temperaLayerImageAssets: 16,
  cappellaCustomEmojiImages: 24, cappellaCustomAvatarImages: 8,
}
var MP_IMAGE_DB = 'dsh-music.visual-assets.v1'
var mpImageUrls = new Map()
var mpImageQueue = Promise.resolve()

function mpQueueImages(action) {
  var result = mpImageQueue.then(action)
  mpImageQueue = result.catch(function () {})
  return result
}

function mpImageTransaction(mode, action) {
  return new Promise(function (resolve, reject) {
    var open = window.indexedDB.open(MP_IMAGE_DB, 1)
    open.onupgradeneeded = function () { open.result.createObjectStore('images') }
    open.onerror = function () { reject(open.error) }
    open.onsuccess = function () {
      var db = open.result
      try {
        var tx = db.transaction('images', mode)
        tx.oncomplete = function () { resolve() }
        tx.onabort = function () { reject(tx.error || new Error(t('data.imageFailed'))) }
        action(tx.objectStore('images'))
      } catch (error) {
        if (tx) tx.abort()
        reject(error)
      } finally { db.close() }
    }
  })
}

function mpImageItems(value) {
  return Array.isArray(value) ? value : value ? [value] : []
}

function mpMapImages(prefs, convert) {
  var result = Object.assign({}, prefs)
  Object.keys(MP_IMAGE_SLOTS).forEach(function (key) {
    if (!Object.prototype.hasOwnProperty.call(prefs, key)) return
    var items = mpImageItems(prefs[key]).map(function (item) { return convert(item, key) })
    result[key] = MP_IMAGE_SLOTS[key] === 1 ? items[0] || null : items
  })
  return result
}

function mpStoredImagePrefs(prefs) {
  return mpMapImages(prefs, function (image) {
    if (!image || !image.assetKey) return image
    return { id: image.id, name: image.name, size: image.size, assetKey: image.assetKey }
  })
}

function mpHydrateImages(prefs) {
  return mpMapImages(prefs, function (image) {
    if (!image || !image.assetKey) return image
    return Object.assign({}, image, { url: mpImageUrls.get(image.assetKey) || '' })
  })
}

function mpImageBytes(prefs) {
  var total = 0
  mpMapImages(prefs, function (image) {
    if (image) total += Number(image.size) || Math.ceil(String(image.url || '').length * 0.75)
  })
  return total
}

function mpReleaseImageUrls(keep) {
  mpImageUrls.forEach(function (url, id) {
    if (keep && keep.has(id)) return
    URL.revokeObjectURL(url)
    mpImageUrls.delete(id)
  })
}

function mpDecodeImage(image) {
  var source = String(image && image.url || '')
  var match = /^data:(image\/[\w.+-]+)?;base64,/i.exec(source)
  if (!match) throw new Error(t('data.backupBadFile'))
  var bytes = atob(source.slice(match[0].length))
  return new Blob([Uint8Array.from(bytes, function (ch) { return ch.charCodeAt(0) })], { type: match[1] || 'image/png' })
}

function mpValidateImage(blob) {
  if (!blob || !/^image\/(png|jpe?g|webp|gif|svg\+xml|avif|bmp|x-icon|apng)$/i.test(blob.type) || !blob.size) {
    throw new Error(t('data.imageInvalid'))
  }
  return new Promise(function (resolve, reject) {
    var url = URL.createObjectURL(blob)
    var img = new Image()
    img.onload = function () { URL.revokeObjectURL(url); resolve() }
    img.onerror = function () { URL.revokeObjectURL(url); reject(new Error(t('data.imageInvalid'))) }
    img.src = url
  })
}

// 先提交新的 Blob，再一次写入引用和对应样式选项。写偏好失败时回收新图并保留原图。
async function mpCommitImages(patch, files) {
  var fresh = new Map()
  var refs = mpMapImages(patch, function (image, key) {
    if (image.assetKey && !files.has(image)) return image
    var blob = files.get(image)
    var id = key + '-' + Date.now() + '-' + Math.random().toString(36).slice(2)
    fresh.set(id, blob)
    return { id: image.id || id, name: image.name, size: blob.size, assetKey: id }
  })
  if (fresh.size) {
    await mpImageTransaction('readwrite', function (store) {
      fresh.forEach(function (blob, id) { store.put(blob, id) })
    })
  }
  var old = readPrefs()
  var keep = new Set()
  mpMapImages(Object.assign({}, old, refs), function (image) { if (image) keep.add(image.assetKey) })
  var obsolete = []
  mpMapImages(old, function (image) {
    if (image && image.assetKey && !keep.has(image.assetKey)) obsolete.push(image.assetKey)
  })
  try {
    fresh.forEach(function (blob, id) { mpImageUrls.set(id, URL.createObjectURL(blob)) })
    savePrefs(mpHydrateImages(refs), true)
  } catch (error) {
    fresh.forEach(function (_, id) { keep.delete(id) })
    obsolete.forEach(function (id) { keep.add(id) })
    mpReleaseImageUrls(keep)
    if (fresh.size) await mpImageTransaction('readwrite', function (store) {
      fresh.forEach(function (_, id) { store.delete(id) })
    })
    throw error
  }
  mpReleaseImageUrls(keep)
  if (obsolete.length) await mpImageTransaction('readwrite', function (store) {
    obsolete.forEach(function (id) { store.delete(id) })
  }).catch(mpImageFailure) // 引用已提交，清理旧图失败不能误触发配置回滚。
}

function mpImageFailure(error) {
  if (typeof showToast === 'function') showToast(t('data.imageFailed') + ' ' + errorText(error))
}

function mpChangeImages(key, input, patchFor) {
  return mpPrepareImages(key, input, patchFor).catch(mpImageFailure)
}

function mpPrepareImages(key, input, patchFor) {
  var list = Array.from(input || [])
  return mpQueueImages(async function () {
    var previous = key === 'temperaLayerImageAssets' && list.length ? readPrefs()[key] || [] : []
    if (previous.length + list.length > MP_IMAGE_SLOTS[key]) throw new Error(t('data.imageLimit', { n: MP_IMAGE_SLOTS[key] }))
    var files = new Map()
    var items = previous.slice()
    for (var file of list) {
      await mpValidateImage(file)
      var image = { id: key + '-' + Date.now() + '-' + Math.random().toString(36).slice(2), name: file.name || 'image' }
      files.set(image, file)
      items.push(image)
    }
    var patch = patchFor(readPrefs(), items.slice(previous.length))
    patch[key] = items
    await mpCommitImages(patch, files)
  })
}

function mpPickImages(key, patchFor) {
  var picker = document.createElement('input') // dsh-ui-allow 原生文件选择器，无可见输入框
  picker.type = 'file'
  picker.accept = 'image/*'
  picker.multiple = MP_IMAGE_SLOTS[key] > 1
  picker.onchange = function () {
    if (picker.files && picker.files.length) void mpChangeImages(key, picker.files, patchFor)
  }
  picker.click()
}

async function mpPrepareImageImport(patch, migration) {
  var files = new Map()
  for (var key of Object.keys(MP_IMAGE_SLOTS)) {
    if (!(key in patch)) continue
    var items = mpImageItems(patch[key])
    if (!migration && items.length > MP_IMAGE_SLOTS[key]) throw new Error(t('data.imageLimit', { n: MP_IMAGE_SLOTS[key] }))
    for (var item of items) {
      if (migration && item && item.assetKey) continue
      var blob = mpDecodeImage(item)
      if (!migration) await mpValidateImage(blob)
      files.set(item, blob)
    }
  }
  return files
}

function mpRestoreImagePrefs(patch, prepared) {
  return mpQueueImages(async function () {
    var files = prepared || await mpPrepareImageImport(patch, false)
    var merged = Object.assign({}, readPrefs(), patch)
    normalizeTuningPrefs(merged, patch)
    Object.keys(patch).forEach(function (key) { patch[key] = merged[key] })
    await mpCommitImages(patch, files)
  })
}

function mpBootImages() {
  var prefs = prefsStore.get()
  if (!Object.keys(MP_IMAGE_SLOTS).some(function (key) { return mpImageItems(prefs[key]).length })) return
  void mpQueueImages(async function () {
    var patch = {}
    var pending = []
    Object.keys(MP_IMAGE_SLOTS).forEach(function (key) {
      var items = mpImageItems(prefs[key])
      if (items.some(function (image) { return image && !image.assetKey })) patch[key] = prefs[key]
      items.forEach(function (item) { if (item && item.assetKey) pending.push(item.assetKey) })
    })
    if (pending.length) {
      await mpImageTransaction('readonly', function (store) {
        pending.forEach(function (key) {
          var request = store.get(key)
          request.onsuccess = function () {
            if (request.result) mpImageUrls.set(key, URL.createObjectURL(request.result))
          }
        })
      })
      prefsStore.set(readPrefs())
    }
    if (Object.keys(patch).length) await mpCommitImages(patch, await mpPrepareImageImport(patch, true))
    if (pending.some(function (key) { return !mpImageUrls.has(key) })) throw new Error(t('data.imageMissing'))
  }).catch(mpImageFailure)
}

// 备份继续使用可移植的 v1 格式，不把当前浏览器的 Blob URL 或数据库键带到另一台电脑。
function mpBackupImagePrefs() {
  return mpQueueImages(async function () {
    var prefs = readPrefs()
    var blobs = new Map()
    var images = []
    var result = mpMapImages(prefs, function (item) {
      if (!item || !item.assetKey) return item
      var image = { id: item.id, name: item.name }
      images.push([image, item.assetKey])
      return image
    })
    if (images.length) await mpImageTransaction('readonly', function (store) {
      images.forEach(function (pair) {
        var request = store.get(pair[1])
        request.onsuccess = function () { blobs.set(pair[1], request.result) }
      })
    })
    for (var pair of images) {
      var blob = blobs.get(pair[1])
      if (!blob) throw new Error(t('data.imageMissing'))
      pair[0].url = await new Promise(function (resolve, reject) {
        var reader = new FileReader()
        reader.onload = function () { resolve(reader.result) }
        reader.onerror = function () { reject(reader.error) }
        reader.readAsDataURL(blob)
      })
    }
    return result
  })
}

function mpClearImages(all) {
  return mpQueueImages(async function () {
    var removeDatabase = async function () {
      if (!window.indexedDB) return
      await new Promise(function (resolve, reject) {
        var request = window.indexedDB.deleteDatabase(MP_IMAGE_DB)
        request.onsuccess = resolve
        request.onerror = function () { reject(request.error) }
        request.onblocked = function () { reject(new Error(t('data.imageFailed'))) }
      })
    }
    if (all) {
      await removeDatabase()
      mpReleaseImageUrls()
      return
    }
    var prefs = readPrefs()
    var patch = {
      monetBackgroundTuning: Object.assign({}, prefs.monetBackgroundTuning, {backgroundSource:'cover-derived'}),
      nomandBackgroundTuning: Object.assign({}, prefs.nomandBackgroundTuning, {imageSource:'cover-derived'}),
      monetTuning: Object.assign({}, prefs.monetTuning, {portraitSource:'cover'}),
      temperaTuning: Object.assign({}, prefs.temperaTuning, {layerImages:[]}),
      cappellaTuning: Object.assign({}, prefs.cappellaTuning, {avatarSource:'cover', emojiPackSource:'builtin'}),
    }
    Object.keys(MP_IMAGE_SLOTS).forEach(function (key) { patch[key] = prefDefaultOf(key) })
    savePrefs(patch, true)
    mpReleaseImageUrls()
    await removeDatabase()
  })
}
