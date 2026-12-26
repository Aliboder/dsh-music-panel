// 对齐 Folia services/settingsTransfer/settingsImportPlan 的分组差异和选择性写入。
// DSH v1 同时包含 Host 配置、偏好和 IndexedDB 图片，缺失字段保持原值。
function mpSameBackupValue(left, right) {
  if (left === right) return true
  if (left === undefined || right === undefined) return false
  try { return JSON.stringify(left) === JSON.stringify(right) } catch { return false }
}

function mpBackupGroup(key) {
  function matches(prefixes) { return prefixes.split(' ').some(function (prefix) { return key.startsWith(prefix) }) }
  if (MP_IMAGE_SLOTS[key] || key.endsWith('Tuning') || matches('bg np theme visualizer lyricStyle lyricRender lyricAntialias lyricIntensity lyricBeat lyricColor lyricTheme latent')) return 'stage'
  if (matches('lyric subtitle showTranslation showHarmony harmony externalLyrics autoUseBestLyric composer idleLyrics chatLyrics')) return 'lyrics'
  if (matches('volume audio hifi play voice replay loop resume sleep autoResume remember normalize eq crossfade automix queue autoSkip shuffle preventSleep onlineQuality wave')) return 'playback'
  return 'general'
}

function mpBackupShape(key, value) {
  if (MP_IMAGE_SLOTS[key] === 1) return value === null || (typeof value === 'object' && !Array.isArray(value))
  if (key === 'lyricStyleRandomPool') return value === null || Array.isArray(value)
  if (key === 'bgUrlSelectedId') return value === null || typeof value === 'string'
  var sample = prefDefaultOf(key)
  return value !== null && typeof value === typeof sample && Array.isArray(value) === Array.isArray(sample)
}

async function mpPlanSettingsImport(parsed) {
  if (!parsed || parsed.format !== 'dsh-music-panel.backup' || parsed.version !== 1) throw new Error(t('data.backupBadFile'))
  var groups = []
  var skipped = 0
  function add(id, key, value, previous, host) {
    if (mpSameBackupValue(value, previous)) return
    var group = groups.find(function (item) { return item.id === id })
    if (!group) {
      group = { id: id, selected: id !== 'folders' && id !== 'cache', changes: [] }
      groups.push(group)
    }
    group.changes.push({ key: key, value: value, previous: previous, host: host })
  }
  var current = readPrefs()
  var source = parsed.prefs || {}
  var allowed = new Set(prefKeys())
  if (Object.keys(MP_IMAGE_SLOTS).some(function (key) { return source[key] && mpImageItems(current[key]).length })) {
    // 可读时按实际图片比较。旧图片已丢失时仍允许从备份修复。
    try { current = await mpBackupImagePrefs() } catch {}
  }
  Object.keys(source).forEach(function (key) {
    if (!allowed.has(key) || !mpBackupShape(key, source[key])) { skipped++; return }
    add(mpBackupGroup(key), key, source[key], current[key], false)
  })
  var host = parsed.host || {}
  var patch = {}
  var sample = { roots: [], hiddenRoots: [], hiddenTracks: [], ignoredFolders: [], depth: 0, extensions: [], cacheDir: '', watchFolders: false }
  Object.keys(sample).forEach(function (key) {
    var value = host[key]
    if (value === undefined) return
    if (Array.isArray(sample[key]) ? Array.isArray(value) && value.every(function (v) { return typeof v === 'string' }) : typeof value === typeof sample[key]) patch[key] = value
    else skipped++
  })
  if (host.roots !== undefined && !patch.roots) {
    delete patch.hiddenRoots
    delete patch.hiddenTracks
    delete patch.ignoredFolders
  }
  if (Object.keys(patch).length) {
    var body = await postJson(API + 'config', { previewImport: patch })
    var preview = body.preview
    if (!preview) throw new Error(t('data.backupBadFile'))
    skipped += preview.skipped.length
    Object.keys(preview.changes).forEach(function (key) {
      var id = key === 'cacheDir' ? 'cache' : 'folders'
      add(id, key, preview.changes[key], preview.previous[key], true)
    })
  }
  return { groups: groups, skipped: skipped }
}

async function mpApplySettingsImport(plan) {
  var prefsPatch = {}
  var patch = {}
  var previous = {}
  plan.groups.forEach(function (group) {
    if (!group.selected) return
    group.changes.forEach(function (change) {
      if (change.host) {
        patch[change.key] = change.value
        previous[change.key] = change.previous
      } else prefsPatch[change.key] = change.value
    })
  })
  // 只解码选中的图片，验证全部通过后才可写 Host。
  var prepared = await mpPrepareImageImport(prefsPatch, false)
  var changedHost = Object.keys(patch).length > 0
  if (changedHost) await postJson(API + 'config', Object.assign({ importExpected: previous }, patch))
  try {
    if (Object.keys(prefsPatch).length) await mpRestoreImagePrefs(prefsPatch, prepared)
  } catch (error) {
    if (changedHost) {
      try { await postJson(API + 'config', Object.assign({ importExpected: patch }, previous)) }
      catch { throw new Error(t('data.backupRollbackFailed') + ' ' + errorText(error)) }
    }
    throw error
  }
  return changedHost
}

function BackupPreview(props) {
  var backupPlan = props.plan
  var labels = {
    playback: t('data.importPlayback'), stage: t('data.importStage'), lyrics: t('data.importLyrics'),
    general: t('data.importGeneral'), folders: t('data.importFolders'), cache: t('data.importCache'),
  }
  return h('div', { className: 'mp-kit-body' },
    h('p', { className: 'mp-set-desc' }, backupPlan.groups.length ? t('data.importChoose') : t('data.importUnchanged')),
    backupPlan.skipped ? h('p', { className: 'mp-set-desc' }, t('data.importSkipped', { n: backupPlan.skipped })) : null,
    backupPlan.groups.map(function (group) {
      var label = labels[group.id]
      var path = group.changes.find(function (item) { return item.key === 'cacheDir' || item.key === 'roots' })
      var desc = t('data.importCount', { n: group.changes.length })
      if (path) desc += ' · ' + (Array.isArray(path.value) ? path.value.join(' / ') || t('data.importNoRoots') : path.value || t('data.importDefault'))
      return h(SetRow, { key: group.id, label: label, desc: desc },
        h(Switch, { label: label, value: group.selected, disabled: props.busy, onChange: function (value) {
          props.onChange(function (plan) {
            return Object.assign({}, plan, { groups: plan.groups.map(function (item) {
              return item.id === group.id ? Object.assign({}, item, { selected: value }) : item
            }) })
          })
        } }))
    }))
}
