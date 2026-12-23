/**
 * 播放器卡片的三个页签：外观、歌词、队列，以及音频区。
 *
 * 从 PlayerSheetInner 提出；曲目/偏好/调参控件经 deps 注入为局部别名。
 */
function createSheetPanes(deps) {
  var props = deps.props
  var onClose = deps.onClose
  var track = deps.track
  var prefs = deps.prefs
  var ui = deps.ui
  var online = deps.online
  var snap = deps.snap
  var localThemeState = deps.localThemeState
  var index = deps.index
  var lookPicker = deps.lookPicker
  var setLookPicker = deps.setLookPicker
  var queueListRef = deps.queueListRef
  var isOnlineTrack = deps.isOnlineTrack
  var isNavidromeTrack = deps.isNavidromeTrack
  var cover = deps.cover
  var title = deps.title
  var artist = deps.artist
  var album = deps.album
  var mpNavRow = deps.mpNavRow
  var mpPanelRow = deps.mpPanelRow
  var cardButton = deps.cardButton
  var mpCard = deps.mpCard
  var mpSection = deps.mpSection
  var STYLE_TUNING_PREF = deps.STYLE_TUNING_PREF
  var resetStyleParams = deps.resetStyleParams
  var segmented = deps.segmented
  var mpScaleStepper = deps.mpScaleStepper
  var classicTuningBlock = deps.classicTuningBlock
  var tiltTuningBlock = deps.tiltTuningBlock
  var partitaTuningBlock = deps.partitaTuningBlock
  var fumeTuningBlock = deps.fumeTuningBlock
  var claddaghTuningBlock = deps.claddaghTuningBlock
  var hanabiTuningBlock = deps.hanabiTuningBlock
  var cadenzaTuningBlock = deps.cadenzaTuningBlock
  var sonnetTuningBlock = deps.sonnetTuningBlock
  var monetTuningBlock = deps.monetTuningBlock
  var machiTuningBlock = deps.machiTuningBlock
  var lumiereTuningBlock = deps.lumiereTuningBlock
  var pendoloTuningBlock = deps.pendoloTuningBlock
  var dioramaTuningBlock = deps.dioramaTuningBlock
  var temperaTuningBlock = deps.temperaTuningBlock
  var tuneTuningBlock = deps.tuneTuningBlock
  var metaphorTuningBlock = deps.metaphorTuningBlock
  var nebbiaTuningBlock = deps.nebbiaTuningBlock

  // 「外观」页签在 player-sheet/panes/look-pane.js。

  /**
   * Where the lyric comes from — Folia's source row for a local file: the file's own
   * lyrics, the matched online lyric, and the instrumental mark. The choice is stored on
   * the song, so the reset control appears only when this song has an explicit one.
   */
  // 「歌词」页签与调参块在 player-sheet/panes/lyrics-pane.js。
  var lyricsModule = createLyricsPane({
    props: props, track: track, prefs: prefs, online: online,
    lookPicker: lookPicker, setLookPicker: setLookPicker,
    isOnlineTrack: isOnlineTrack, isNavidromeTrack: isNavidromeTrack,
    cover: cover, title: title, album: album,
    mpNavRow: mpNavRow, mpPanelRow: mpPanelRow, cardButton: cardButton,
    mpCard: mpCard, mpSection: mpSection, segmented: segmented, mpScaleStepper: mpScaleStepper,
    classicTuningBlock: classicTuningBlock, tiltTuningBlock: tiltTuningBlock,
    partitaTuningBlock: partitaTuningBlock, fumeTuningBlock: fumeTuningBlock,
    claddaghTuningBlock: claddaghTuningBlock, hanabiTuningBlock: hanabiTuningBlock,
    cadenzaTuningBlock: cadenzaTuningBlock, sonnetTuningBlock: sonnetTuningBlock,
    monetTuningBlock: monetTuningBlock, machiTuningBlock: machiTuningBlock,
    lumiereTuningBlock: lumiereTuningBlock, pendoloTuningBlock: pendoloTuningBlock,
    dioramaTuningBlock: dioramaTuningBlock, temperaTuningBlock: temperaTuningBlock,
    tuneTuningBlock: tuneTuningBlock, metaphorTuningBlock: metaphorTuningBlock, nebbiaTuningBlock: nebbiaTuningBlock,
  })
  var cardLyricsPane = lyricsModule.cardLyricsPane
  var lyricSourceControl = lyricsModule.lyricSourceControl
  var gainHint = lyricsModule.gainHint
  var cappellaTuningBlock = lyricsModule.cappellaTuningBlock
  var lyricTuningBlocks = lyricsModule.lyricTuningBlocks
  var gainBlock = lyricsModule.gainBlock
  var lyricSegRow = lyricsModule.lyricSegRow
  var lyricStyleBlock = lyricsModule.lyricStyleBlock
  var lyricDisplayBlock = lyricsModule.lyricDisplayBlock
  // 「外观」页签在 player-sheet/panes/look-pane.js；它的调参块取自 lyricsModule。
  var lookModule = createLookPane({
    props: props, track: track, prefs: prefs, snap: snap,
    localThemeState: localThemeState, lookPicker: lookPicker, setLookPicker: setLookPicker,
    cover: cover, title: title, mpNavRow: mpNavRow, mpPanelRow: mpPanelRow,
    cardButton: cardButton, mpCard: mpCard, STYLE_TUNING_PREF: STYLE_TUNING_PREF,
    resetStyleParams: resetStyleParams, segmented: segmented,
    lyricTuningBlocks: lyricTuningBlocks,
  })
  var cardLookPane = lookModule.cardLookPane
  var styleRenderQualityBlock = lookModule.styleRenderQualityBlock
  var randomStyleBlock = lookModule.randomStyleBlock
  /**
   * 播放列表 — Folia's QueueTab, with the plugin's player actions and DSH rows.
   * The list owns its scrollbar so a long queue can be dragged; a floating hint points
   * at the playing row and scrolls back to it.
   */
  // 「队列」页签在 player-sheet/panes/queue-pane.js。
  var cardQueuePane = createQueuePane({ props: props, onClose: onClose, track: track, snap: snap, index: index, queueListRef: queueListRef })
  /** Folia classic's own tuning controls (settings are DSH rows; values are Folia's). */
  /**
   * 音量 — the card's volume row, now on the audio page. It is the keyboard path; the player
   * page's edge rail is the fast one.
   */
  // 「音频」页签在 player-sheet/panes/audio-pane.js。
  var audioPaneModule = createAudioPane({
    track: track,
    prefs: prefs,
    ui: ui,
    online: online,
    snap: snap,
    mpCard: deps.mpCard,
    mpPanelRow: mpPanelRow,
    cardButton: cardButton,
    segmented: segmented,
    gainBlock: gainBlock,
  })
  var cardAudioPane = audioPaneModule.tab
  var volumeBlock = audioPaneModule.volumeBlock

  return {
    styleRenderQualityBlock: styleRenderQualityBlock,
    randomStyleBlock: randomStyleBlock,
    cardLookPane: cardLookPane,
    lyricSourceControl: lyricSourceControl,
    gainHint: gainHint,
    cardLyricsPane: cardLyricsPane,
    cappellaTuningBlock: cappellaTuningBlock,
    lyricTuningBlocks: lyricTuningBlocks,
    gainBlock: gainBlock,
    lyricSegRow: lyricSegRow,
    lyricStyleBlock: lyricStyleBlock,
    lyricDisplayBlock: lyricDisplayBlock,
    cardQueuePane: cardQueuePane,
    volumeBlock: volumeBlock,
    cardAudioPane: cardAudioPane,
  }
}
