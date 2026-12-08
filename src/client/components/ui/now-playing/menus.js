/**
 * 播放页的弹层状态：设置菜单、歌词编辑、全屏、附加面板（睡眠定时等）。
 *
 * 从 now-playing/index.js 提出（批次 5）。这六项原先散在组件顶部，各自带 ref 与
 * 「点外面或按 Esc 就收起」的监听；关闭规则是两段独立的 effect，与播放状态无关。
 *
 * 关闭逻辑原样保留两条细节：设置菜单要同时认容器与按钮（点按钮是切换，不是先关再开）；
 * 附加面板要认容器与音频区（那里的控件打开的面板不该被自己的点击关掉）。
 */

/**
 * @param {{prefs: object, audioRef: object}} props audioRef 由组件持有（音频区在别处渲染）
 */
function useNowPlayingMenus(props) {
  var prefs = props.prefs
  var audioRef = props.audioRef

  var settingsPair = useState(false)
  var settingsOpen = settingsPair[0]
  var setSettingsOpen = settingsPair[1]
  var settingsRef = useRef(null)
  var settingsBtnRef = useRef(null)
  var settingsPosPair = useState(null)
  var settingsPos = settingsPosPair[0]
  var setSettingsPos = settingsPosPair[1]

  var editorPair = useState(false)
  var editorOpen = editorPair[0]
  var setEditorOpen = editorPair[1]

  var fsPair = useState(false)
  var isFullscreen = fsPair[0]
  var setIsFullscreen = fsPair[1]

  var extraPair = useState('')
  var extraPanel = extraPair[0]
  var setExtraPanel = extraPair[1]
  var sleepCustomPair = useState('')
  var sleepCustom = sleepCustomPair[0]
  var setSleepCustom = sleepCustomPair[1]
  var sleepRemaining = useCountdown(extraPanel === 'sleep' ? prefs.sleepDeadline : 0)
  var sleepRef = useRef(null)

  useEffect(
    function () {
      if (!settingsOpen) return undefined
      function onDown(event) {
        var target = event.target
        if (settingsRef.current && settingsRef.current.contains(target)) return
        if (settingsBtnRef.current && settingsBtnRef.current.contains(target)) return
        setSettingsOpen(false)
      }
      function onKey(event) {
        if (event.key === 'Escape') setSettingsOpen(false)
      }
      document.addEventListener('pointerdown', onDown, true)
      window.addEventListener('keydown', onKey)
      return function () {
        document.removeEventListener('pointerdown', onDown, true)
        window.removeEventListener('keydown', onKey)
      }
    },
    [settingsOpen],
  )

  useEffect(
    function () {
      if (extraPanel === '') return undefined
      function onDown(event) {
        if (sleepRef.current && sleepRef.current.contains(event.target)) return
        if (audioRef.current && audioRef.current.contains(event.target)) return
        setExtraPanel('')
      }
      function onKey(event) {
        if (event.key === 'Escape') setExtraPanel('')
      }
      document.addEventListener('pointerdown', onDown, true)
      window.addEventListener('keydown', onKey)
      return function () {
        document.removeEventListener('pointerdown', onDown, true)
        window.removeEventListener('keydown', onKey)
      }
    },
    [extraPanel],
  )

  return {
    settingsOpen: settingsOpen,
    setSettingsOpen: setSettingsOpen,
    settingsRef: settingsRef,
    settingsBtnRef: settingsBtnRef,
    settingsPos: settingsPos,
    setSettingsPos: setSettingsPos,
    editorOpen: editorOpen,
    setEditorOpen: setEditorOpen,
    isFullscreen: isFullscreen,
    setIsFullscreen: setIsFullscreen,
    extraPanel: extraPanel,
    setExtraPanel: setExtraPanel,
    sleepCustom: sleepCustom,
    setSleepCustom: setSleepCustom,
    sleepRemaining: sleepRemaining,
    sleepRef: sleepRef,
  }
}
