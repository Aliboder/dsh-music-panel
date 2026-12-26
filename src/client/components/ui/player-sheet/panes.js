/**
 * 对齐 Folia UnifiedPanel 的当前页条件渲染。歌词模块还为音频和外观提供
 * 增益与样式调参函数，仅创建函数，不提前构建这些页的控件。
 */
function renderSheetPage(deps) {
  if (deps.index === 2) return createQueuePane(deps)()
  var controls = Object.assign({}, deps, createSheetTuning(deps))
  var lyrics = createLyricsPane(controls)
  if (deps.index === 1) return lyrics.cardLyricsPane()
  if (deps.index === 3) return createAudioPane(Object.assign(controls, { gainBlock: lyrics.gainBlock })).tab()
  if (deps.index === 4) return createLookPane(Object.assign(controls, { lyricTuningBlocks: lyrics.lyricTuningBlocks })).cardLookPane()
  return null
}
