/**
 * Split from src/client/components/ui/settings.js.
 */
/** 输入框歌词颜色：8 个预设 + 跟随封面 + 自由取色 + 默认。 */
function ComposerLyricColorControl(props) {
  var value = typeof props.value === 'string' ? props.value : ''
  var follow = value === 'follow'
  var custom = /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#7aaaff'
  function pick(next) {
    if (typeof props.onChange === 'function') props.onChange(next)
  }
  return h('div', { className: 'mp-color-control' },
    MP_COMPOSER_LYRIC_COLOR_PRESETS.map(function (color) {
      return h('button', {
        key: color,
        type: 'button',
        title: color,
        className: 'mp-color-dot' + (!follow && value.toLowerCase() === color ? ' is-on' : ''),
        style: { background: color },
        onClick: function () { pick(color) },
      })
    }),
    h('button', {
      type: 'button',
      className: 'mp-color-chip' + (follow ? ' is-on' : ''),
      title: t('settings.composerLyricColorFollow'),
      onClick: function () { pick('follow') },
    }, t('settings.composerLyricColorFollow')),
    h('label', { className: 'mp-color-chip mp-color-custom', title: t('settings.composerLyricColorCustom') },
      t('settings.composerLyricColorCustom'),
      h('input', { type: 'color', value: custom, onChange: function (event) { pick(event.target.value) } }),
    ),
    h('button', {
      type: 'button',
      className: 'mp-color-chip' + (value === '' ? ' is-on' : ''),
      onClick: function () { pick('') },
    }, t('settings.composerLyricColorDefault')),
  )
}

function ComposerMotionControl(props) {
  var label = t('settings.composerFloatLongWords')
  return h(SetRow, { label: label, desc: t('settings.composerFloatLongWordsDesc') },
    h(Switch, {
      value: props.prefs.composerFloatLongWords === true,
      disabled: props.prefs.composerLyrics !== true,
      label: label,
      onChange: function (value) { props.patch({ composerFloatLongWords: value }) },
    }),
  )
}

function clampLyricGlobalOffset(value) {
  var number = Number(value)
  if (!isFinite(number)) number = 0
  return Math.max(-LYRIC_GLOBAL_OFFSET_LIMIT_MS, Math.min(LYRIC_GLOBAL_OFFSET_LIMIT_MS, Math.round(number)))
}

/**
 * 设置 → 在线与账号: the song that is playing.
 *
 * The player card used to show the platform, the account state and the ID on its audio page;
 * they live here now, next to the account they describe.
 */
function SettingsNowPlayingCard() {
  var snap = usePlayerSnapshot()
  var store = useStore(onlineStore)
  var track = snap.queue[snap.index] || null
  var providerId = track && track.onlineProvider ? String(track.onlineProvider) : ''
  if (providerId === '') return null
  var info = (store.providers || {})[providerId] || {}
  return h(
    'div',
    { key: 'now-playing', className: cx('mp-online-card', 'is-now-playing') },
    h(
      'div',
      { className: 'mp-online-card-head' },
      h('span', { className: 'mp-online-logo' }, providerLogo(providerId, 38)),
      h(
        'div',
        { className: 'mp-online-title' },
        h('div', { className: 'mp-online-name' }, t('settings.nowPlaying')),
        h('div', { className: 'mp-online-state' }, sourceLabelOf(providerId)),
      ),
    ),
    h(
      'div',
      { className: 'mp-online-body' },
      h(
        'div',
        { className: 'mp-online-meta' },
        h('strong', { className: 'mp-online-nick', title: String(track.title || '') }, String(track.title || '')),
        h(
          'span',
          { className: 'mp-online-hint-text' },
          (info.loggedIn === true ? t('online.loggedIn') : t('online.loggedOut')) +
            (track.artist ? ' · ' + track.artist : ''),
        ),
        track.onlineId ? h('span', { className: 'mp-online-id', title: 'ID ' + track.onlineId }, 'ID ' + track.onlineId) : null,
      ),
    ),
  )
}
