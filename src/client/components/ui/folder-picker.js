/**
 * 曲库和缓存共用宿主目录浏览器。空路径是驱动器列表，parent 为空字符串时仍可返回。
 */
function FolderPickerDialog(props) {
  var cacheDir = props.layer?.props?.mode === 'cacheDir'
  var library = useStore(libraryStore)
  var [state, setState] = useState({ phase: 'loading', path: '', parent: null, dirs: [], error: '' })
  var [filter, setFilter] = useState('')
  var [saving, setSaving] = useState(false)
  var request = useRef(0)
  var list = useRef(null)
  var duplicate = !cacheDir && mpMusicRootExists(library.config?.roots, state.path)
  var ready = !saving && state.phase === 'ready'
  var needle = filter.trim().toLowerCase()
  var dirs = useMemo(function () {
    return needle ? state.dirs.filter(function (dir) { return dir.name.toLowerCase().includes(needle) }) : state.dirs
  }, [needle, state.dirs])

  async function load(target) {
    if (saving) return
    var ticket = ++request.current
    setState(function (previous) { return { ...previous, phase: 'loading', error: '' } })
    try {
      var body = await getJson(API + 'browse?path=' + encodeURIComponent(target))
      if (ticket !== request.current) return
      setFilter('')
      setState({
        phase: 'ready', path: body.path || '', parent: body.parent ?? null,
        dirs: Array.isArray(body.dirs) ? body.dirs : [], error: '',
      })
    } catch (error) {
      if (ticket !== request.current) return
      setState(function (previous) {
        return { ...previous, phase: 'error', failedPath: target, error: errorText(error) }
      })
    }
  }

  useEffect(function () {
    void load('')
    return function () { request.current++ }
  }, [])
  useLayoutEffect(function () {
    if (list.current) list.current.scrollTop = 0
  }, [state.path, needle])

  function close() {
    request.current++
    popLayer()
  }
  async function useHere() {
    if (!ready || !state.path || duplicate) return
    var ticket = ++request.current
    setSaving(true)
    var ok = cacheDir ? await saveHostConfig({ cacheDir: state.path }) : await mpAddMusicRoot(state.path)
    if (ticket !== request.current) return
    setSaving(false)
    if (!ok) return
    if (cacheDir) showToast(t('data.cacheDirChanged'))
    close()
  }

  function filterKeys(event) {
    if (event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
    if (event.key === 'Escape' && filter) {
      event.stopPropagation()
      event.preventDefault()
      setFilter('')
    } else if (event.key === 'Enter' && dirs.length === 1) {
      event.preventDefault()
      void load(dirs[0].path)
    } else if (event.key === 'ArrowDown' && list.current) {
      event.preventDefault()
      list.current.querySelector('button')?.focus()
    }
  }

  return h(KitModal, {
    title: t(cacheDir ? 'data.cacheDirPick' : 'v2.folderPick'),
    className: 'mp-folder-picker', onClose: close,
    footer: [
      h(Button, { key: 'cancel', variant: 'ghost', onClick: close }, t('page.cancel')),
      h(Button, { key: 'here', variant: 'primary', icon: 'check', disabled: !ready || !state.path || duplicate,
        onClick: useHere }, t('v2.folderHere')),
    ],
  },
    h('div', { className: 'mp-folder-nav' },
      h(IconButton, { icon: 'chevronLeft', title: t('v2.folderUp'), disabled: state.parent === null || saving,
        onClick: function () { void load(state.parent) } }),
      h('div', { className: 'mp-folder-path', title: state.path }, state.path || t('settings.drives'))),
    state.phase === 'error' ? h('div', { className: 'mp-folder-error', role: 'alert' },
      h('span', { title: state.error }, t('settings.folderReadFailed'), state.failedPath ? ' · ' + state.failedPath : ''),
      h(Button, { icon: 'refresh', onClick: function () { void load(state.failedPath) } }, t('p3.retry'))) : null,
    state.dirs.length > 7 ? h(KitInput, { className: 'mp-folder-filter', placeholder: t('settings.filterFolders'),
      icon: 'search', value: filter, onChange: setFilter, onKeyDown: filterKeys, disabled: saving }) : null,
    h('div', { className: 'mp-folder-list', ref: list, 'aria-busy': state.phase === 'loading' },
      state.phase === 'loading' ? h('div', { className: 'mp-folder-state', role: 'status' }, h(Spinner), t('v2.loading')) :
      dirs.length ? dirs.map(function (dir) {
        return h(Button, {
          key: dir.path, variant: 'ghost', icon: 'folder', title: dir.name, className: 'mp-folder-row', disabled: saving,
          onClick: function () { void load(dir.path) },
        }, h('span', { className: 'mp-folder-row-name' }, dir.name), icon('chevronRight', 14))
      }) : state.phase === 'ready' ? h('div', { className: 'mp-folder-state', role: 'status' },
        t(needle ? 'settings.noFolderMatch' : 'v2.folderEmpty')) : null),
    duplicate && ready ? h('div', { className: 'mp-folder-note', role: 'status' }, t('settings.folderExists')) : null)
}
