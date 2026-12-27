/**
 * 设置页「聊天与待机」：待机全屏、待机延时、聊天背景。
 *
 * 延时输入用草稿：允许暂时的空值或越界值，失焦/回车才归一化写回偏好；
 * 这样删光重输时不会每敲一个数字就被夹到边界。
 */
function AmbientLyricsSettings(props) {
  var prefs = props.prefs
  var patchPrefs = props.patchPrefs
  var draftPair = useState(String(prefs.idleLyricsDelaySec))
  var draft = draftPair[0]
  var setDraft = draftPair[1]
  useEffect(function () {
    setDraft(String(prefs.idleLyricsDelaySec))
  }, [prefs.idleLyricsDelaySec])
  function commit() {
    var seconds = Number(draft)
    if (!isFinite(seconds)) seconds = prefs.idleLyricsDelaySec
    seconds = Math.min(600, Math.max(1, Math.round(seconds)))
    setDraft(String(seconds))
    if (seconds !== prefs.idleLyricsDelaySec) patchPrefs({ idleLyricsDelaySec: seconds })
  }
  return h(
    React.Fragment,
    null,
    h(ExternalLyricsSettings, { prefs: prefs, patch: patchPrefs }),
    h(
      SetRow,
      { key: 'idle-lyrics', label: t('settings.idleLyrics'), desc: t('settings.idleLyricsDesc') },
      h(Switch, {
        value: prefs.idleLyricsEnabled === true,
        label: t('settings.idleLyrics'),
        onChange: function (value) {
          patchPrefs({ idleLyricsEnabled: value })
        },
      }),
    ),
    h(
      SetRow,
      { key: 'idle-lyrics-delay', label: t('settings.idleLyricsDelay'), desc: t('settings.idleLyricsDelayDesc') },
      h(KitInput, {
        type: 'number',
        className: 'mp-ambient-delay',
        value: draft,
        label: t('settings.idleLyricsDelay'),
        onChange: function (value) {
          setDraft(value)
        },
        onBlur: commit,
        onKeyDown: function (event) {
          if (event.key !== 'Enter') return
          event.preventDefault()
          if (event.target && typeof event.target.blur === 'function') event.target.blur()
        },
      }),
    ),
    h(
      SetRow,
      { key: 'chat-lyrics', label: t('settings.chatLyricsBackground'), desc: t('settings.chatLyricsBackgroundDesc') },
      h(Switch, {
        value: prefs.chatLyricsBackgroundEnabled === true,
        label: t('settings.chatLyricsBackground'),
        onChange: function (value) {
          patchPrefs({ chatLyricsBackgroundEnabled: value })
        },
      }),
    ),
    prefs.chatLyricsBackgroundEnabled && h(SetRow, { key: 'chat-rate', label: t('settings.chatLyricsFrameRate') },
      h(KitSelect, {
        label: t('settings.chatLyricsFrameRate'), value: String(prefs.chatLyricsFrameRate || 'off'),
        options: ['off'].concat(MP_CHAT_FRAME_RATE_OPTIONS).map(function (rate) {
          return { value: String(rate), label: rate === 'off' ? t('settings.followGlobalShort') : rate + ' fps' }
        }),
        onChange: function (value) { patchPrefs({ chatLyricsFrameRate: mpParseChatFrameRate(value) }) },
      })),
  )
}

function ExternalLyricsSettings(props) {
  var state = useStore(mpExternalLyrics)
  var enabled = props.prefs.externalLyricsEnabled === true
  var [open, setOpen] = useState(false)
  var status = state.track ? state.track.title + ' · ' + state.track.artist + (state.paused ? ' · ' + t('external.pause') : '')
    : state.status === 'error' ? t('external.error') : state.status === 'connected' ? t('external.ready') : t('external.wait')
  return h(React.Fragment, null,
    h(SetRow, { label: t('external.enable'), desc: t('external.hint') },
      h(Switch, { label: t('external.enable'), value: enabled, onChange: function (value) {
        setOpen(false)
        props.patch({ externalLyricsEnabled: value })
      } })),
    enabled ? h(SetRow, { label: 'Now Playing', desc: status },
      h(Button, { variant: 'outline', disabled: !state.track, onClick: function () { setOpen(true) } }, t('external.open'))) : null,
    enabled && open && state.track ? h(KitModal, { headless: true, onClose: function () { setOpen(false) } },
      h('div', { style: { position: 'fixed', inset: 0, background: 'var(--dsw-alias-bg-base)' } },
        h(AmbientLyricsStage, { external: true }),
        h('div', { style: { position: 'absolute', right: '24px', top: '24px' } },
          h(Button, { variant: 'outline', onClick: function () { setOpen(false) } }, t('v2.close'))))) : null)
}
