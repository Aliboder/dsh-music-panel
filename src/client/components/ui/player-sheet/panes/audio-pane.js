/**
 * 播放卡「音频」页签：音质、音量与播放增益。
 *
 * 从 player-sheet/panes.js 提出（批次 5）。音量行与它的静音切换一起搬，
 * 因为两者共用同一份「拖到 0 即静音」的判断。
 */

/**
 * @param {{track: object|null, prefs: object, ui: object, online: object, snap: object,
 *   mpCard: Function, mpPanelRow: Function, cardButton: Function, segmented: Function,
 *   gainBlock: Function}} deps
 */
function createAudioPane(deps) {
  var track = deps.track
  var prefs = deps.prefs
  var ui = deps.ui
  var online = deps.online
  var snap = deps.snap
  var mpCard = deps.mpCard
  var mpPanelRow = deps.mpPanelRow
  var cardButton = deps.cardButton
  var segmented = deps.segmented
  var gainBlock = deps.gainBlock

  function volumeBlock() {
    var volume = Number(snap.volume)
    if (!isFinite(volume)) volume = 1
    var muted = snap.muted === true
    var heard = muted ? 0 : volume
    return h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
      h(IconButton, {
        icon: muted || heard === 0 ? 'mute' : heard < 0.5 ? 'volumeLow' : 'volume',
        size: 16,
        title: muted ? t('sheet.unmute') : t('sheet.mute'),
        onClick: function () {
          player.setMuted(!muted)
        },
      }),
      h('input', {
        type: 'range',
        className: 'mp-range',
        min: '0',
        max: '1',
        step: '0.01',
        value: String(heard),
        'aria-label': t('sheet.volume'),
        onChange: function (event) {
          player.setVolume(Number(event.target.value))
        },
        style: { width: '96px', minWidth: '0' },
      }),
      h('span', { className: 'mp-set-val', style: { width: '36px' } }, String(Math.round(heard * 100)) + '%'),
    )
  }

  // 音频 tab — quality, volume, how playback flows, the loudness fix and the effects window.
  function cardAudioPane() {
    var providerId = track && track.onlineProvider
      ? String(track.onlineProvider)
      : online && online.provider
        ? String(online.provider)
        : ''
    var providers = online && online.providers ? online.providers : {}
    var qualityLevels = audioQualityLevelsOf(providers, providerId)
    var preference = normalizeAudioQuality(prefs.onlineQuality)
    var litQuality = resolveAudioQuality(providers, providerId, preference)
    var currentQuality = snap && typeof snap.quality === 'string' ? snap.quality : ''
    var currentLabel = currentQuality === 'local'
      ? t('settings.audioQualityLocal')
      : currentQuality
        ? t(audioQualityLabelKey(currentQuality) || 'settings.audioQualityUnknown')
        : t('settings.audioQualityUnknown')
    var nextLabel = t(audioQualityLabelKey(litQuality) || 'settings.audioQualityUnknown')
    var qualityHint = t('settings.audioQualityNextHint')
    if (preference !== litQuality) qualityHint += ' ' + t('settings.audioQualityFallback', { value: nextLabel })
    return h(
      'div',
      { key: 'audio-pane', className: 'mp-sheet-cards' },
      mpCard('audio-quality', t('sheet.audioQualitySection'), 'equalizer',
        h('div', null,
          mpPanelRow(t('settings.onlineQuality'),
            h(KitSelect, {
              value: litQuality,
              label: t('settings.onlineQuality'),
              preferAbove: true,
              options: qualityLevels.map(function (level) {
                return { value: level, label: t(audioQualityLabelKey(level) || 'settings.audioQualityUnknown') }
              }),
              onChange: function (value) {
                if (value !== litQuality) setPrefs({ onlineQuality: normalizeAudioQuality(value) })
              },
            }),
            qualityHint,
          ),
          mpPanelRow(t('settings.audioQualityCurrent'),
            h('span', { className: 'mp-set-val' }, currentLabel),
            currentQuality !== '' && currentQuality !== 'local' && currentQuality !== litQuality
              ? t('settings.onlineQuality') + '：' + nextLabel
              : null,
          ),
        ),
      ),
      mpCard('audio-playback', t('sheet.audioPlaybackSection'), 'volume',
        h('div', null,
          mpPanelRow(t('sheet.volume'), volumeBlock()),
          mpPanelRow(t('sheet.smartFade'), h(Switch, {
            value: crossfadeFadeSeconds(prefs) > 0,
            label: t('sheet.smartFade'),
            onChange: function (value) { setPrefs({ crossfadeEnabled: value }) },
          })),
          gainBlock(),
        ),
      ),
      mpCard('audio-ui', t('sheet.audioUiSection'), 'eye',
        h('div', null,
          mpPanelRow(t('settings.playerChromeMode'),
            segmented(
              [
                { value: 'always-visible', label: t('settings.playerChromeAlwaysVisible') },
                { value: 'auto-hide', label: t('settings.playerChromeAutoHide') },
              ],
              ['always-visible', 'auto-hide'].indexOf(prefs.playerChromeVisibilityMode) >= 0
                ? prefs.playerChromeVisibilityMode
                : (prefs.autoHidePlayerChrome === true ? 'auto-hide' : 'always-visible'),
              function (value) {
                setPrefs({ playerChromeVisibilityMode: value, autoHidePlayerChrome: value === 'auto-hide', playerChromeModeChosen: true })
              },
            ),
            t('settings.autoHidePlayerChromeDesc'),
          ),
          prefs.playerChromeVisibilityMode === 'auto-hide'
            ? mpPanelRow(t('settings.playerChromeAutoHideSeconds'),
                h(KitSelect, {
                  value: String(prefs.playerChromeAutoHideSeconds || 3),
                  label: t('settings.playerChromeAutoHideSeconds'),
                  options: [1, 2, 3, 4, 5].map(function (seconds) {
                    return { value: String(seconds), label: t('settings.playerChromeAutoHideSecondsValue', { n: String(seconds) }) }
                  }),
                  onChange: function (value) { setPrefs({ playerChromeAutoHideSeconds: Number(value) || 3 }) },
                }),
                t('settings.playerChromeAutoHideSecondsDesc'),
              )
            : null,
        ),
      ),
      mpCard('audio-effects', t('sheet.effects'), 'equalizer',
        mpPanelRow(t('sheet.effects'), cardButton(t('sheet.open'), function () { pushLayer('equalizer', {}) }),
          t(normalizeEqPrefs(prefs).enabled ? 'eq.procOn' : 'eq.procOff')),
      ),
    )
  }

  return { tab: cardAudioPane, volumeBlock: volumeBlock }
}
