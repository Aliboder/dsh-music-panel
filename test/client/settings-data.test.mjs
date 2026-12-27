/**
 * Source guard for the destructive "clear all plugin data" flow.
 *
 * The actual flow is UI-only (two modals + reload), so this test locks the
 * pieces that are easy to lose during refactors: the confirm token, the host
 * route, the two-step state, and the localStorage ownership prefixes.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prefsSrc } from './helpers/prefs-src.mjs'
import { p3NavSrc } from './helpers/p3-src.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'
import { settingsSrc } from './helpers/settings-src.mjs'
import { composerSrc } from './helpers/ui-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const source = settingsSrc()
const prefsSource = prefsSrc()
const composerSource = composerSrc()
const i18nSource = i18nText()
const profileSource = readFileSync(join(root, 'src/client/services/player/effects/profile.js'), 'utf8')

test('舞台图片参与分类清理、导入导出和全量清空，主题缓存同时失效', () => {
  const assets = readFileSync(join(root, 'src/client/stores/visual-assets.js'), 'utf8')
  assert.match(source, /mpClearImages\(false\)/)
  assert.match(source, /mpClearImages\(true\)/)
  assert.match(source, /mpClearVisualThemes\(\)/)
  assert.match(source, /mpBackupImagePrefs\(\)/)
  assert.match(source, /mpRestoreImagePrefs\(prefsPatch, prepared\)/)
  assert.match(assets, /indexedDB.deleteDatabase\(MP_IMAGE_DB\)/)
  assert.match(assets, /URL.revokeObjectURL/)
  for (const slot of ['monetBackgroundImage', 'monetPortraitImage', 'cappellaCustomAvatarImages', 'cappellaCustomEmojiImages', 'temperaLayerImageAssets']) {
    assert.ok(assets.slice(0, assets.indexOf('var MP_IMAGE_DB')).includes(slot), slot)
    assert.ok(prefsSource.includes(slot), slot)
  }
})

test('调谐与其他外观偏好共用现有存储，清空插件数据后恢复默认值', () => {
  const data = new Map([['other.prefs', 'keep']])
  const localStorage = {
    get length() { return data.size },
    key: index => [...data.keys()][index],
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key),
  }
  const sandbox = { window: { localStorage }, createStore: () => ({ set() {} }) }
  const clear = source.match(/function clearPluginLocalStorage\(\) \{[\s\S]*?\n  \}/)[0]
  runInNewContext(prefsSource + '\n' + clear, sandbox)
  const tuneTuning = { character: 'deepseek', scene: 'snow', keywordColors: false }
  sandbox.savePrefs({ lyricStyle: 'tune', tuneTuning, composerFloatLongWords: true })
  assert.equal(sandbox.readPrefs().composerFloatLongWords, true)
  assert.deepEqual([...data.keys()], ['other.prefs', 'music.prefs.v2'])
  assert.deepEqual({ ...sandbox.readPrefs().tuneTuning }, tuneTuning)
  sandbox.clearPluginLocalStorage()
  assert.equal(sandbox.readPrefs().composerFloatLongWords, false)
  assert.deepEqual([...data.keys()], ['other.prefs'])
  assert.deepEqual({ ...sandbox.readPrefs().tuneTuning }, { character: 'original', scene: 'auto', keywordColors: true })
})

test('local removal defaults to hiding, moving files requires a second explicit choice', async () => {
  const calls = []
  const layers = []
  const sandbox = {
    API: 'music/', t: key => key, createStore: () => ({ set() {} }),
    pushLayer: (_, props) => layers.push(props),
    showToast() {}, loadLibrary() {},
    saveConfig: async patch => { calls.push(['config', patch]); return true },
    postJson: async (url, body) => { calls.push([url, body]); return { moved: body.paths, failed: [] } },
  }
  runInNewContext(readFileSync(join(root, 'src/client/components/common/select.js'), 'utf8'), sandbox)
  sandbox.openTrackRemoval(['a', 'a', 'b'])
  assert.equal(calls.length, 0)
  const choice = layers.pop()
  assert.equal(choice.confirmLabel, 'p3.removeLibrary')
  await choice.onConfirm()
  assert.deepEqual(structuredClone(calls), [['config', { hideTracks: ['a', 'b'] }]])
  choice.alternative.run()
  assert.equal(calls.length, 1)
  const warning = layers.pop()
  assert.equal(warning.warning, true)
  assert.equal(warning.confirmLabel, 'p3.moveToTrash')
  await warning.onConfirm()
  assert.deepEqual(structuredClone(calls[1]), ['music/remove', { paths: ['a', 'b'], confirm: 'move-to-trash' }])
})

test('clear-all data flow keeps the confirm token and two-step UI', () => {
  assert.match(source, /data\/clear/)
  assert.match(source, /confirm:\s*'clear-all'/)
  assert.match(source, /setResetStage\(2\)/)
  assert.match(source, /data\.resetTitleFinal/)
  assert.match(source, /trash\?summary=1/)
  assert.match(source, /setDeleteOriginals\(false\)/)
  assert.match(source, /hasOriginals && !deleteOriginals/)
  assert.match(source, /confirmTrash: deleteOriginals \? resetTrash\.revision : undefined/)
  assert.match(source, /player\.clearOnlineRequests\(\)\s*player\.exitRadio/)
  assert.match(source, /category === 'audio' \|\| category === 'all'\) player\.clearOnlineRequests\(\)/)
  assert.match(source, /player\.exitRadio\(\)\s*player\.clear\(\)\s*clearListeningStats\(\)\s*clearPluginLocalStorage\(\)/)
  assert.match(source, /location\.reload/)
})

test('clear-all data flow covers the panel-v3 navigation key', () => {
  const route = p3NavSrc()
  assert.match(route, /music\.ui\.v4/, 'the new route key lives under the cleared music. prefix')
  assert.match(route, /music\.ui\.v3/, 'the v3 route key is still read for migration')
  assert.match(route, /music\.ui\.v2/, 'the old route key is still read for migration')
})

test('settings page reflects current features and no dead preferences', () => {
  assert.match(source, /onlineQuality/, 'online quality is configurable')
  assert.match(source, /LookChoiceGrid/, 'background choices are in settings')
  assert.match(source, /settings.crossfadeSeconds/, 'crossfade duration is configurable')
  assert.match(source, /about.diagnostics/, 'Host diagnosis lives under About')
  // Folia's 歌词来源 page restored this switch: a platform's own word timing is kept
  // unless the preferred source has word timing too.
  assert.match(prefsSource, /lyricKeepProviderWordTiming: true/, 'the keep-own-word-timing switch has a default')
  assert.match(source, /settings\.lyricKeepProviderWordTiming/, 'and a settings row')
  for (const dead of ['bgBlend', 'composerLyricPlace', 'coverStyle', 'npTransparentBg']) {
    assert.doesNotMatch(prefsSource, new RegExp(dead), `${dead} was removed from PREF_DEFAULTS`)
    assert.doesNotMatch(source, new RegExp(dead), `${dead} has no settings UI`)
  }
  assert.match(prefsSource, /replayGainMode: 'off'/, 'loudness balance defaults to off')
  assert.match(source, /voiceInputPause/, 'Folia voice-input pause has a settings row')
  assert.match(source, /audioFocusDucking/, 'external TTS ducking has a settings row')
  assert.match(prefsSource, /audioFocusDuckLevel/, 'ducking level has a persisted default')
})

test('the composer seat is one list button, hidden by its own switch', () => {
  const start = composerSource.indexOf('function ComposerCluster')
  const end = composerSource.length
  assert.ok(start >= 0 && end > start, 'ComposerCluster still exists')
  const cluster = composerSource.slice(start, end)
  assert.match(cluster, /data-queue-toggle/, 'the seat opens the queue')
  assert.equal(
    (cluster.match(/className: cx\('mp-cbtn'/g) || []).length,
    1,
    'the seat renders one queue button',
  )
  assert.doesNotMatch(cluster, /player\.toggle/, 'the seat carries no transport action')
  assert.match(cluster, /prefs\.composerListButton === false/, 'the switch removes the seat')
  // The button pops the queue out beside itself: leaving the chat to the panel was the bug.
  assert.match(cluster, /onClick: toggle/, 'the seat toggles a popover instead of leaving the page')
  assert.match(cluster, /function toggle\(event\)[\s\S]{0,260}setOpen\(\!open\)/, 'the toggle flips a local popover')
  assert.match(cluster, /h\(QueuePanel, \{/, 'the popover is the panel queue, one implementation')
  assert.match(composerSource, /function composerQueueStyle\(rect\)/, 'the popover position is computed from the button rect')
  assert.match(cluster, /\{ rect: anchor \}/, 'the popover is anchored to the button')
  assert.match(composerSource, /popover: 'manual'/, 'the top layer keeps a transformed host ancestor from clipping it')
  assert.match(prefsSource, /composerListButton: true/, 'the seat is shown by default')
  assert.match(source, /settings\.composerListButton/, 'the switch has a settings row')
  for (const key of ['settings.composerListButton', 'settings.composerListButtonDesc']) {
    assert.equal(
      (i18nSource.match(new RegExp("'" + key.replace(/\./g, '\\.') + "':", 'g')) || []).length,
      2,
      key + ' is defined in zh and en',
    )
  }
})

test('profile storage is covered by the music. clear prefix', () => {
  assert.match(profileSource, /music\.profile\.v1/, 'profile storage lives under music.')
  assert.match(source, /'music\.'/, 'clear-all removes the music. prefix')
})

test('clear-all data flow covers plugin localStorage ownership prefixes', () => {
  for (const prefix of ["'music.'", "'dsh-music'", "'mu.'", "'lyric_'", "'visualizer_'", "'url_background_'", "'folia.dev.'"]) {
    assert.ok(source.includes(prefix), `missing localStorage prefix ${prefix}`)
  }
  assert.match(source, /_tuning/)
})

test('search history is covered by the music. prefs clear scope', () => {
  assert.match(prefsSource, /searchHistory: \[\]/)
  assert.match(source, /'music\.'/)
})
test('settings pages share page heads, grouped cards and disclosures', () => {
  assert.match(source, /function settingsPageHead\(titleKey, meta\)/)
  const tabs = runInNewContext(source.match(/var SETTINGS_TABS = (\[[\s\S]+?\n\])/)[1])
  assert.equal(tabs.length, 7)
  for (const { label: key } of tabs) {
    assert.match(source, new RegExp("settingsPageHead\\(\\s*'" + key.replace(/\./g, '\\.') + "'"), 'page head: ' + key)
  }
  assert.doesNotMatch(source, /settingsDisclosure\('lyric-style'|kind: 'lyricStyle'/)
  assert.equal(source.match(/lyricStudioSettingsRow\(prefs\),/g)?.length, 2, 'both settings tabs show the studio entry')
  assert.ok(source.includes("settingsDisclosure('bg-mode',"), 'the background grid is folded')
  const composer = source.indexOf("settingsGroup('composer'")
  const performance = source.indexOf("settingsGroup('performance'")
  const look = source.indexOf("settingsGroup('look'")
  assert.ok(composer >= 0 && composer < performance && performance < look, 'the heavy player look group comes last')
  assert.match(source, /settingsGroup\(\s*'diagnostics'/)
  for (const nav of ['settings.navDisplay', 'settings.navContent', 'settings.navAbout']) {
    assert.ok(source.includes(nav), 'navigation group ' + nav)
  }
})

function backupContext() {
  const requests = []
  const prefs = { volume: 0.5, lyricFontStyle: 'old', monetPortraitImage: null, sortDir: 'asc' }
  const context = {
    API: 'music/', t: key => key, errorText: String, requests,
    readPrefs: () => ({ ...prefs }), prefKeys: () => Object.keys(prefs),
    prefDefaultOf: key => prefs[key], normalizeTuningPrefs() {},
    savePrefs: (patch, strict) => { assert.equal(strict, true); Object.assign(prefs, patch) },
    postJson: async (url, payload) => {
      assert.equal(url, 'music/config')
      requests.push(JSON.parse(JSON.stringify(payload)))
      if (payload.previewImport) return { preview: { changes: { depth: 5 }, previous: { depth: 4 }, skipped: ['gone'] } }
      return { ok: true }
    },
    prefs,
  }
  for (const file of ['stores/visual-assets.js', 'components/ui/settings/backup.js']) {
    runInNewContext(readFileSync(join(root, 'src/client', file), 'utf8'), context)
  }
  return context
}

function backupInput(prefs) {
  return { format: 'dsh-music-panel.backup', version: 1, host: { depth: 5, roots: ['gone'], credentials: 'ignored' }, prefs }
}

test('导入按组预览差异，跳过未知键和错误类型，取消的组与原目录都不写入', async () => {
  const c = backupContext()
  await assert.rejects(c.mpPlanSettingsImport({ version: 2 }), /backupBadFile/)
  const plan = await c.mpPlanSettingsImport(backupInput({ volume: 0.8, sortDir: 'asc', foo: true, lyricFontStyle: 1 }))
  assert.deepEqual(Array.from(plan.groups, g => g.id), ['playback', 'folders'])
  assert.equal(plan.groups[1].selected, false)
  assert.equal(plan.skipped, 3)
  assert.equal(c.prefs.volume, 0.5)
  assert.deepEqual(c.requests, [{ previewImport: { depth: 5, roots: ['gone'] } }])
  assert.equal(await c.mpApplySettingsImport(plan), false)
  assert.equal(c.requests.length, 1)
  assert.equal(c.prefs.volume, 0.8)
  assert.equal(c.prefs.lyricFontStyle, 'old')
  assert.equal(c.prefs.foo, undefined)
})

test('损坏图片在提交前被拒绝，取消该组仍可导入目录和播放选项', async () => {
  const c = backupContext()
  const plan = await c.mpPlanSettingsImport(backupInput({ volume: 0.8, monetPortraitImage: { url: 'broken' } }))
  plan.groups.forEach(g => { g.selected = true })
  await assert.rejects(c.mpApplySettingsImport(plan), /backupBadFile/)
  assert.equal(c.prefs.volume, 0.5)
  assert.equal(c.requests.length, 1)
  plan.groups.find(g => g.id === 'stage').selected = false
  assert.equal(await c.mpApplySettingsImport(plan), true)
  assert.deepEqual(c.requests[1], { depth: 5, importExpected: { depth: 4 } })
  assert.equal(c.prefs.volume, 0.8)
})

test('本机写入失败按预览快照回滚 Host，回滚冲突明确提示', async () => {
  const c = backupContext()
  const plan = await c.mpPlanSettingsImport(backupInput({ volume: 0.8 }))
  plan.groups.forEach(g => { g.selected = true })
  c.savePrefs = () => { throw Error('quota') }
  await assert.rejects(c.mpApplySettingsImport(plan), /quota/)
  assert.deepEqual(c.requests[2], { depth: 4, importExpected: { depth: 5 } })
  const post = c.postJson
  c.postJson = (url, body) => { if (body.depth === 4) throw Error('conflict'); return post(url, body) }
  await assert.rejects(c.mpApplySettingsImport(plan), /backupRollbackFailed/)
  assert.equal(c.prefs.volume, 0.5)
})

test('播客断点可单独清理，并进入缓存详情和插件全量清理', () => {
  assert.match(source, /episodeKeys = \['music.podcastPositions'\]/)
  assert.equal(source.match(/clearStorageKeys\(episodeKeys\)/g).length, 2)
  assert.match(source, /'music\.'/)
})

test('Folia 设置搜索按标题、分组与插件别名定位，过滤本机不可用的项', () => {
  const library = readFileSync(join(root, 'src/client/components/library/tools.bundle.js'), 'utf8')
  const tools = runInNewContext(library + '\ncreateLibraryTools()')
  const group = { id: 'settings.performance', titleKey: 'performance' }
  const entries = tools.buildSettingsSearchEntries(
    [{ label: '显示与播放', items: [{ id: 'appearance', label: '外观与布局' }] }],
    { appearance: [
      { id: 'settings.visualizerFrameRate', labelKey: 'frame', group },
      { id: 'hidden', labelKey: 'absent', group, available: () => false },
    ] },
    key => ({ performance: '性能', frame: '帧率上限' }[key]), { isElectron: true },
  )
  assert.equal(entries.length, 3)
  const search = q => tools.searchSettings(entries, q, 'zh')
  assert.equal(search(' FPS ')[0].targetId, 'settings.visualizerFrameRate')
  assert.equal(search('性能')[0].targetId, 'settings.performance')
  assert.equal(search('帧率')[0].path, '外观与布局 › 性能')
  assert.equal(search('   ').length, 0)
})

test('添加音乐目录前匹配已有路径，配置读取失败不能用空列表覆盖曲库', async () => {
  const library = readFileSync(join(root,'src/client/components/library/library.js'),'utf8')
  const tracks = readFileSync(join(root,'src/client/panel-v3/model/tracks.js'),'utf8')
  let config = null
  const writes = []
  const ctx = {
    libraryStore: {get:()=>({config})}, loadConfig:async()=>null,
    saveConfig:async patch => { writes.push([...patch.roots]); return true },
    showToast:()=>{}, t:key=>key,
  }
  const src = tracks.slice(tracks.indexOf('function p3FolderPath'), tracks.indexOf('function p3LocalFolders'))
    + library.slice(library.indexOf('function mpMusicRootExists'), library.indexOf('async function saveConfig'))
  runInNewContext(src,ctx)
  assert.equal(await ctx.mpAddMusicRoot('D:/Music'),false)
  config = {roots:['D:\\Music', '\\\\NAS\\Jazz', '/home/Music']}
  assert.equal(await ctx.mpAddMusicRoot('d:/music/'),false)
  assert.equal(await ctx.mpAddMusicRoot('//nas/jazz'),false)
  assert.equal(await ctx.mpAddMusicRoot('/home/Music/'),false)
  assert.deepEqual(writes,[])
  assert.equal(await ctx.mpAddMusicRoot('/home/music'),true)
  assert.deepEqual(writes,[[...config.roots,'/home/music']])
})
