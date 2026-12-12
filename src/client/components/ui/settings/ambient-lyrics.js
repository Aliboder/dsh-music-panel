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
  )
}
