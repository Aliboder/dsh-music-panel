/** 按 Folia UnifiedPanel 只组装当前页。音频页复用歌词模块的增益控件。 */
function renderSheetPage(deps) {
  if (deps.index === 2) return createQueuePane(deps)()
  var controls = Object.assign({}, deps, createSheetTuning())
  if (deps.index === 4) return createLookPane(controls).cardLookPane()
  var lyrics = createLyricsPane(controls)
  if (deps.index === 1) return lyrics.cardLyricsPane()
  if (deps.index === 3) return createAudioPane(Object.assign(controls, { gainBlock: lyrics.gainBlock })).tab()
  return null
}
