/** Player appearance uses the same immediate preferences as the rows around it. */
function AmbientLyricsSettings(props) {
  var SwitchControl = hostComponent('Switch')
  var InputControl = hostComponent('Input')
  if (SwitchControl === null || InputControl === null) return null

  var prefs = props.prefs
  var patch = props.patchPrefs
  return h(React.Fragment, null,
    h(SetRow, { label: t('settings.idleLyrics'), desc: t('settings.idleLyricsDesc') },
      h(SwitchControl, {
        checked: prefs.idleLyricsEnabled === true,
        label: t('settings.idleLyrics'),
        onChange: function (checked) { patch({ idleLyricsEnabled: checked }) },
      }),
    ),
    h(SetRow, { label: t('settings.idleLyricsDelay'), desc: t('settings.idleLyricsDelayDesc') },
      h(InputControl, {
        key: prefs.idleLyricsDelaySec,
        className: 'mp-ambient-lyrics-delay',
        'aria-label': t('settings.idleLyricsDelay'),
        type: 'number',
        min: 1,
        max: 600,
        step: 1,
        defaultValue: prefs.idleLyricsDelaySec,
        disabled: prefs.idleLyricsEnabled !== true,
        onBlur: function (event) {
          var field = event.currentTarget
          var seconds = field.value === '' ? prefs.idleLyricsDelaySec : normalizeIdleLyricsDelay(field.value)
          field.value = String(seconds)
          if (seconds !== prefs.idleLyricsDelaySec) patch({ idleLyricsDelaySec: seconds })
        },
        onKeyDown: function (event) {
          if (event.key === 'Enter') event.currentTarget.blur()
        },
      }),
    ),
    h(SetRow, { label: t('settings.chatLyricsBackground'), desc: t('settings.chatLyricsBackgroundDesc') },
      h(SwitchControl, {
        checked: prefs.chatLyricsBackgroundEnabled === true,
        label: t('settings.chatLyricsBackground'),
        onChange: function (checked) { patch({ chatLyricsBackgroundEnabled: checked }) },
      }),
    ),
  )
}
