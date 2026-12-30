/**
 * 存储与备份守卫：Folia 的四组 + 危险操作，每一行都要有真实的 Host 动作。
 *
 * 背景：这一页此前把「在线缓存统计」和「插件数据目录」混在一张平铺列表里，
 * 「分析数据 / 智能平衡数据」根本没有入口。对齐 Folia 后，每个清除按钮都必须
 * 落到 /data/clear 或 /online/cache，缓存目录与目录监视必须真的写进 Host 配置。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prefsSrc } from './helpers/prefs-src.mjs'
import { lyricsSrc } from './helpers/lyrics-src.mjs'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'
import { settingsSrc } from './helpers/settings-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const clientDir = join(root, 'src/client')
const settingsSource = settingsSrc()
const prefsSource = prefsSrc()
const routeDir = join(root, 'src/host/http/routes')
// data 路由在 routes/data/*.js，清空映射在 app/data-clear.js。
const dataDir = join(routeDir, 'data')
const routesSource = ['src/host/http/routes.js']
  .concat(readdirSync(routeDir).filter((file) => file.endsWith('.js')).map((file) => 'src/host/http/routes/' + file))
  .concat(readdirSync(dataDir).filter((file) => file.endsWith('.js')).map((file) => 'src/host/http/routes/data/' + file))
  .concat(['src/host/app/data-clear.js'])
  .map((file) => readFileSync(join(root, file), 'utf8'))
  .join('\n')
const configSource = readFileSync(join(root, 'src/host/stores/config.js'), 'utf8')
const stringsSource = i18nText()

function cacheTabSource() {
  // 「存储与缓存」页签在 settings/cache-tab.js。
  const cacheFile = readFileSync(join(root, 'src/client/components/ui/settings/cache-tab.js'), 'utf8')
  const start = cacheFile.indexOf('function cacheTab()')
  const end = settingsSource.indexOf('function aboutTab(')
  assert.ok(start >= 0 && end > start, 'settings.js still has a storage tab')
  return settingsSource.slice(start, end)
}

function clientFiles(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) out.push(...clientFiles(path))
    else if (name.endsWith('.js')) out.push(path)
  }
  return out
}

// 从设置页实际生成的按钮进入确认框，异步清理保持挂起时也能观测提示和刷新。
function storagePanel(post, window = { localStorage: { getItem: () => null, removeItem() {} } }) {
  const buttons = new Map()
  const notifications = [], refreshed = []
  let confirm
  const context = {
    window, API: '/music/', postJson: post, getJson: async url => { refreshed.push(url); return {} },
    showToast: message => notifications.push(message), errorText: error => error.message,
    Button: 'button', IconButton: 'icon', SetRow: 'row', Switch: 'switch', KitSelect: 'select',
    t: key => key, fmtBytes: String, readPrefs: () => ({}), mpImageBytes: () => 0, settingsPageHead() {},
    mpClearImages() {}, mpClearVisualThemes() {}, player: { clearOnlineRequests() {} },
    loadLibrary() {}, loadPlaylists() {}, loadFavorites() {},
    h(type, props, ...children) {
      if (props?.key?.startsWith('detail-')) {
        const button = children.flat().find(child => child?.props?.icon === 'trash')
        buttons.set(props.key.slice(7), button.props.onClick)
      }
      return { type, props, children }
    },
    settingsGroup(key, label, rows, foot, action) {
      if (key === 'cacheDetails') buttons.set('all', action.props.onClick)
    },
    pushLayer(name, options) { assert.equal(name, 'confirm'); confirm = options.onConfirm },
  }
  runInNewContext(readFileSync(join(clientDir, 'components/ui/settings/cache-tab.js'), 'utf8'), context)
  const panel = context.createCacheTab({
    prefs: {}, library: {}, setCache() {}, setData() {}, loadConfig() {}, setStorageTick() {}, backupDialog() {},
  })
  panel.tab()
  return { panel, notifications, refreshed, clear(key) { buttons.get(key)(); confirm() } }
}

test('所有存储清理操作仅在实际完成后提示一次和刷新一次，失败不报成功', async () => {
  const settle = () => new Promise(resolve => setImmediate(resolve))
  for (const key of ['audio', 'cover', 'lyrics', 'playlists', 'all']) {
    for (const fail of [false, true]) {
      const pending = Promise.withResolvers()
      const page = storagePanel(() => pending.promise)
      page.clear(key)
      await settle()
      assert.deepEqual(page.notifications, [], key + ' 未完成')
      assert.deepEqual(page.refreshed, [], key + ' 未完成')
      if (fail) pending.reject(new Error('fixture failed'))
      else pending.resolve({ ok: true })
      await settle()
      assert.deepEqual(page.notifications, [fail ? 'fixture failed' : 'data.cacheCleared'], key)
      assert.deepEqual(page.refreshed, fail ? [] : ['/music/online/cache', '/music/data'], key)
    }
  }
  for (const key of ['episodes', 'profile', 'balance', 'visual-images']) {
    const page = storagePanel(() => assert.fail('本地清理不必发 Host 请求'))
    page.clear(key)
    await settle()
    assert.deepEqual(page.notifications, ['data.cacheCleared'], key)
    assert.equal(page.refreshed.length, 2)
  }
})

test('窗口禁止读取 localStorage 时仍能打开存储页并操作 Host 缓存', async () => {
  const requests = []
  const window = { get localStorage() { throw new DOMException('disabled', 'SecurityError') } }
  const page = storagePanel(async (url, body) => requests.push([url, body.category]), window)
  assert.equal(page.panel.storageBytes(['music.profile.v1']), 0)
  assert.doesNotThrow(() => page.panel.clearStorageKeys(['music.podcastPositions']))
  page.clear('cover')
  await new Promise(resolve => setImmediate(resolve))
  assert.deepEqual(requests, [['/music/online/cache', 'cover']])
  assert.deepEqual(page.notifications, ['data.cacheCleared'])
})

test('存储页按 Folia 分组，缓存详情每行都有清除动作', () => {
  const tab = cacheTabSource()
  for (const key of ['data.groupMedia', 'data.groupDetails', 'data.groupWatch', 'data.groupBackup', 'data.groupDanger']) {
    assert.ok(tab.includes(key), key + ' is one of the storage groups')
  }
  for (const key of [
    'data.cacheDir',
    'data.cacheLimit',
    'data.cacheSongs',
    'data.rowPlaylists',
    'data.rowLyrics',
    'data.rowCover',
    'data.rowAudio',
    'data.rowProfile',
    'data.rowBalance',
    'data.rowLyricsExport',
    'data.clearAll',
  ]) {
    assert.ok(tab.includes(key), key + ' is a storage row')
  }
  // The actions must be real Host requests, not a text-only shell.
  assert.match(tab, /pushLayer\('folderPicker', \{ mode: 'cacheDir' \}\)/, 'the cache folder uses the folder picker')
  assert.match(tab, /revealHostDir\('cache'\)/, 'open folder goes through the Host')
  assert.match(tab, /saveHostConfig\(\{ watchFolders: value \}\)/, 'folder watching is persisted in the Host config')
  assert.match(tab, /API \+ 'data\/clear'/, 'detail rows clear Host data by category')
  assert.match(tab, /API \+ 'online\/cache'/, 'media and cover rows clear the media cache')
  assert.match(tab, /API \+ 'data\/export-lyrics'/, 'lyrics export is a Host action')
  assert.match(tab, /readPrefs\(\)/, 'backup exports the client preferences')
  assert.match(tab, /dsh-music-panel\.backup/, 'the backup has a format marker')
  assert.match(tab, /prefKeys\(\)/, 'import only accepts known preference keys')
})

test('存储页的每个偏好键都有设置页之外的读取方', () => {
  const tab = cacheTabSource()
  const used = [...new Set([...tab.matchAll(/prefs\.([A-Za-z0-9_]+)/g)].map((match) => match[1]))]
  assert.ok(used.includes('onlineCacheEnabled'), 'the cache switch is read by the player')
  assert.ok(used.includes('onlineCacheLimitGb'), 'the cache limit is read by the cache writer')
  const others = clientFiles(clientDir)
    .filter((path) => !path.startsWith(join(clientDir, 'components/ui/settings')))
    .map((path) => readFileSync(path, 'utf8'))
    .join('\n')
  for (const key of used) {
    assert.ok(others.includes(key), key + ' has no reader outside the settings page')
    assert.ok(prefsSource.includes(key + ':'), key + ' has a persisted default')
  }
})

test('Host 提供缓存目录、目录监视、分类清空、歌词导出与版本号', () => {
  for (const key of ['cacheDir', 'watchFolders']) {
    assert.ok(configSource.includes(key + ':'), 'config has ' + key)
  }
  for (const route of ["'/data/export-lyrics'", "'/reveal-dir'", "'/library/revision'", "'/data/clear'"]) {
    assert.ok(routesSource.includes(route), 'route ' + route + ' exists')
  }
  assert.match(routesSource, /CLEARABLE_CATEGORIES/, 'setting/account categories are excluded from single clears')
  assert.match(routesSource, /lyrics: 'lyricRecords'/, 'clearing lyrics maps to the memoized records')
  assert.match(routesSource, /store\.invalidate\(\)/, 'a category clear forgets its memoized store')
  assert.ok(existsSync(join(root, 'src/host/services/media/watch.js')), 'the folder watcher exists')
  const watch = readFileSync(join(root, 'src/host/services/media/watch.js'), 'utf8')
  assert.match(watch, /scheduleWatchFlush\(item\)/, 'watcher events use Folia quiet and maximum batch timers')
  assert.match(watch, /isRelevantLocalLibraryChange\(record\)/, 'ignore temporary downloads')
  const library = readFileSync(join(root, 'src/client/components/library/library.js'), 'utf8')
  assert.match(library, /cacheDir: typeof body\.effectiveCacheDir/, 'the client keeps the effective cache directory')
  assert.match(library, /async function saveHostConfig/, 'settings that do not change the library do not trigger a rescan')
  const picker = readFileSync(join(root, 'src/client/components/ui/folder-picker.js'), 'utf8')
  assert.match(picker, /mode === 'cacheDir'/, 'the folder picker can choose the cache directory')
  const shell = p3ShellSrc()
  assert.match(shell, /setInterval\(pollLibraryIndex/, 'the panel polls background scans')
  assert.match(library, /library\/revision/, 'the poll only requests scan status')
})

test('客户端清除会同时清内存，不只在下次启动生效', () => {
  const settings = cacheTabSource()
  assert.match(settings, /clearLyricClientCaches\(\)/, 'lyrics clear also resets the live caches')
  assert.match(settings, /clearProfileStore\(\)/, 'analysis clear resets the live store')
  assert.match(settings, /clearBalanceStore\(\)/, 'balance clear resets the live store')
  const lyrics = lyricsSrc()
  assert.match(lyrics, /FOLIA_STYLES\.clearFontStrokes\(\)/, '清空歌词时同步释放手写字形')
  assert.match(lyrics, /function clearLyricClientCaches/, 'the live lyric clear is defined')
  assert.match(lyrics, /clearLyricOffsets/, 'including the offset memory')
  const profile = readFileSync(join(root, 'src/client/services/player/effects/profile.js'), 'utf8')
  assert.match(profile, /function clearProfileStore/, 'the analysis store is clearable')
  const balance = readFileSync(join(root, 'src/client/services/player/effects/balance-meter.js'), 'utf8')
  assert.match(balance, /function clearBalanceStore/, 'the balance store is clearable')
})

test('存储页文案在两种语言里都定义', () => {
  for (const key of ['data.groupMedia', 'data.groupDetails', 'data.groupWatch', 'data.groupBackup', 'data.cacheDirPick', 'data.backupRow']) {
    const count = (stringsSource.match(new RegExp("'" + key.replace(/\./g, '\\.') + "':", 'g')) || []).length
    assert.equal(count, 2, key + ' is defined in zh and en')
  }
})

console.log('storage-settings.test.mjs ok')

test('配置读取失败、旧请求和清空前的回复都不能覆盖当前目录', async () => {
  const pending = []
  const context = {
    API: '/music/',
    getJson: () => new Promise(resolve => pending.push(resolve)),
    postJson: async (_, config) => ({ config, effectiveCacheDir: 'D:/new-cache' }),
  }
  runInNewContext(['stores/store.js', 'components/library/library.js']
    .map(file => readFileSync(join(clientDir, file), 'utf8')).join('\n'), context)
  const current = () => context.libraryStore.get()
  const old = { config: { roots: ['D:/Old'] }, effectiveCacheDir: 'D:/old-cache' }
  const newer = { roots: ['D:/Music'] }
  const slow = context.loadConfig()
  const fast = context.loadConfig()
  pending.pop()({ config: newer })
  await fast
  pending.shift()(old)
  await slow
  assert.equal(current().config, newer, '旧的设置页回复不能覆盖新配置')

  for (const invalid of [{}, { config: {} }]) {
    const read = context.loadConfig()
    pending.shift()(invalid)
    assert.equal(await read, null)
    assert.equal(current().config, newer, '缺少目录列表的回复保留最后一次成功配置')
  }
  const incomplete = context.loadLibrary(false)
  pending.shift()({ config: {}, tracks: [] })
  await incomplete
  assert.equal(current().config, newer)
  const beforeSave = context.loadConfig()
  const catalog = context.loadLibrary(false)
  const saved = { roots: ['D:/Music', 'D:/Live'] }
  await context.saveHostConfig(saved)
  pending.shift()(old)
  pending.shift()({ ...old, tracks: [{ title: 'Latest' }] })
  await Promise.all([beforeSave, catalog])
  assert.equal(current().config, saved)
  assert.equal(current().cacheDir, 'D:/new-cache')
  assert.equal(current().tracks[0].title, 'Latest')

  const previous = context.loadConfig()
  const save = context.saveConfig(newer)
  await new Promise(resolve => setImmediate(resolve))
  pending.shift()(old)
  pending.shift()({ tracks: [] })
  await Promise.all([previous, save])
  assert.equal(current().config, newer)
  const stale = context.loadConfig()
  context.resetLibraryIndexView()
  pending.shift()(old)
  await stale
  assert.equal(current().config, null)
})

test('后台扫描保留曲库，首个版本号变化即更新，清空时丢弃过期响应', async () => {
  const requests = []
  const pending = []
  const context = {
    API: '/music/', createStore: state => ({ get: () => state, set: delta => Object.assign(state, delta) }),
    getJson: url => { requests.push(url); return new Promise(resolve => pending.push(resolve)) },
    t: key => key,
  }
  runInNewContext(readFileSync(join(clientDir, 'components/library/library.js'), 'utf8'), context)
  const current = () => context.libraryStore.get()
  const startup = context.loadLibrary(false, 'background')
  assert.equal(requests[0], '/music/library?background=1')
  pending.shift()({ tracks: [{ title: 'Saved' }], config: { roots: [], watchFolders: false }, revision: 0, scanning: true })
  await startup
  assert.equal(current().phase, 'ready')
  assert.equal(current().tracks[0].title, 'Saved')
  const original = current().tracks
  const steady = context.pollLibraryIndex()
  pending.shift()({ revision: 0, scanning: false, scannedAt: 123 })
  await steady
  assert.equal(current().tracks, original)
  assert.equal(current().scanning, false)
  assert.equal(current().scannedAt, 123)
  assert.equal(pending.length, 0)
  const poll = context.pollLibraryIndex()
  pending.shift()({ revision: 1, scanning: false })
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(requests[3], '/music/library?current=1&background=1')
  pending.shift()({ tracks: [{ title: 'Updated' }], revision: 1, scanning: false })
  await poll
  assert.equal(current().tracks[0].title, 'Updated')
  const update = context.loadLibrary(true, 'background')
  assert.equal(current().tracks[0].title, 'Updated')
  assert.equal(current().scanning, true)
  context.resetLibraryIndexView()
  pending.shift()({ tracks: [{ title: 'Stale' }], revision: 2 })
  await update
  assert.equal(current().tracks.length, 0)
  assert.equal(current().scanning, false)
  assert.equal(current().revision, 0)
})

test('不可用的本地曲目不加入队列，保留所点曲目在可用列表中的位置', () => {
  const calls = []
  const context = {
    t: key => key, showToast: key => calls.push(key), p3ActivePlaylistContext: () => null,
    player: { playList: (tracks, index) => calls.push([tracks.length, index]) },
  }
  runInNewContext(['stores/store.js','components/library/library.js','panel-v3/model/play-actions.js']
    .map(file => readFileSync(join(clientDir, file), 'utf8')).join('\n'), context)
  const items = [{ path: 'offline', unavailable: true }, { path: 'ok' }, { path: 'last' }]
  context.p3PlayTrack(items, items[0])
  context.p3PlayTrack(items, items[2])
  const repeated = [items[0], items[1], items[2], items[1]]
  context.p3PlayTrack(repeated, items[1], 3)
  context.p3PlayTrack(repeated, items[1], 1)
  context.p3PlayTrack(repeated, { path: 'ok' })
  assert.deepEqual(calls, ['index.reconnect', [2, 1], [3, 2], [3, 0], [3, 0]])
})
