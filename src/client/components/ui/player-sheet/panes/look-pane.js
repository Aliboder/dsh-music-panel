// 播放卡只保留通往统一工作室的入口和插件自己的封面主题工具。
function createLookPane(deps) {
  var props = deps.props
  var prefs = deps.prefs
  var localThemeState = deps.localThemeState
  var mpNavRow = deps.mpNavRow
  var mpPanelRow = deps.mpPanelRow
  var cardButton = deps.cardButton
  var mpCard = deps.mpCard
  var segmented = deps.segmented

  function cardLookPane() {
    return h(
      'div',
      { key: 'look-pane', className: 'mp-sheet-cards' },
      mpCard('look-studio', t('sheet.lyricStyle'), 'note',
        h('div', null,
          mpNavRow(t('studio.open'), mpStyleLabelOf(prefs.lyricStyle), 'note', function () {
            pushLayer('lyricStudio', { player: true, section: 'visualizer' })
          }),
          mpNavRow(t('sheet.background'), mpLookLabel(MP_BG_MODES, prefs.bgMode), 'disc', function () {
            pushLayer('lyricStudio', { player: true, section: 'background' })
          }),
          deps.integrated && props.activeStyleId === 'machi' && FOLIA_STYLES && FOLIA_STYLES.openMachiCameraBar
            ? mpNavRow(t('settings.machiOpenBar'), '', 'eye', function () {
                deps.onClose()
                FOLIA_STYLES.openMachiCameraBar()
              })
            : null,
        ),
      ),
      mpCard('look-theme', t('sheet.theme'), 'disc',
        h(
          'div',
          null,
          mpPanelRow(
            t('sheet.themeSource'),
            h(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
              segmented(
                [
                  { value: 'default', label: t('sheet.sourceDefault') },
                  { value: 'cover', label: t('sheet.sourceAI') },
                  { value: 'custom', label: t('sheet.sourceCustom') },
                ],
                MP_THEME_SOURCES.indexOf(prefs.themeSource) >= 0 ? prefs.themeSource : 'default',
                function (next) {
                  setPrefs({ themeSource: next })
                },
              ),
              h(IconButton, { icon: 'settings', title: t('sheet.theme'), onClick: function () {
                if (typeof props.onAction === 'function') props.onAction('settings')
              } }),
            ),
          ),
          mpPanelRow(
            t('sheet.themeName'),
            h(
              'span',
              { style: { fontSize: '12px', opacity: '.75' } },
              (prefs.themeSource === 'custom'
                ? t('sheet.sourceCustom')
                : prefs.themeSource === 'cover'
                  ? t('sheet.sourceAI')
                  : t('sheet.sourceDefault')) +
                ' · ' +
                (prefs.themeSource === 'cover' && localThemeState.theme
                  ? localThemeState.theme.name
                  : t('sheet.themeBuiltin')),
            ),
          ),
          // Local theme: cover palette + lyric mood, generated on this machine. No model,
          // no network; the button is a fresh variation, the page auto-fills on song change.
          mpPanelRow(
            t('sheet.genAI'),
            cardButton(t('sheet.genFromCover'), function () {
              setPrefs({ themeSource: 'cover' })
              if (typeof mpGenerateLocalThemeForSong !== 'function') return
              mpGenerateLocalThemeForSong({
                key: typeof props.lyricsPath === 'string' ? props.lyricsPath : '',
                cover: typeof props.cover === 'string' ? props.cover : '',
                lyricsText: typeof props.lyricsText === 'string' ? props.lyricsText : '',
                songTitle: typeof props.songTitle === 'string' ? props.songTitle : '',
                variation: Date.now(),
              }).then(
                function (theme) {
                  if (theme !== null && typeof showToast === 'function') showToast(t('sheet.themeGenerated'))
                },
                function () {
                  if (typeof showToast === 'function') showToast(t('sheet.themeFailed'))
                },
              )
            }),
          ),
        ),
      ),
    )
  }

  return { cardLookPane: cardLookPane }
}
