/**
 * 洛雪自定义源。设置页只读清单和当前选择，脚本原文只在用户确认导入时发送一次。
 * 播放和曲库请求仍由在线音源的公共入口负责。
 */
function lxPlatformName(id) {
  if (id === 'kw') return t('lx.kuwo')
  if (id === 'kg') return t('online.providerKugouLite')
  if (id === 'tx') return t('online.providerQq')
  if (id === 'wy') return t('online.providerNetease')
  return t('lx.name')
}

function lxMusicError(error) {
  var code = error && error.body && error.body.error && error.body.error.code
  if (code === 'LX_too-large') return t('lx.tooLarge')
  if (code === 'LX_too-many') return t('lx.tooMany')
  if (code === 'LX_browser') return t('lx.browser')
  if (code === 'LX_no-platform') return t('lx.unsupported')
  if (code === 'LX_not-a-script' || code === 'LX_load-failed') return t('lx.invalid')
  return t('lx.failed')
}

async function lxMusicChange(payload) {
  var before = providerInfoOf('lxmusic').platform
  var next = await postJson(API + 'online/lxmusic', payload)
  // 同一搜索词在四个平台有不同的结果。旧请求也不能把上一个平台的歌放回来。
  searchCache.forEach(function (_, key) { if (key.indexOf('lxmusic|') === 0) searchCache.delete(key) })
  if (onlineStore.get().provider === 'lxmusic' && (!next.enabled || before !== next.platform)) {
    onlineSearchToken += 1
    onlineStore.set({ phase: 'idle', results: [], searchTotal: 0, searchHasMore: false, searchLoadingMore: false })
  }
  await loadProviders()
  if (p3BrowseStore.get().source === 'lxmusic' && next.enabled && next.activeId) p3PageRefreshAll('lxmusic')
  else p3PageCacheDelete('explore', 'lxmusic')
  return next
}

function LxMusicCard(props) {
  var state = props.state
  var enabled = Boolean(state && state.enabled)
  var active = state && state.scripts.find(function (row) { return row.id === state.activeId })
  var busy = props.busy === true
  var pending = props.pending
  var disabled = busy || Boolean(pending)
  var change = props.onChange
  var scriptLabels = state ? state.scripts.map(function (row, index) {
    return { value: row.id, label: (index + 1) + '. ' + row.name + (row.version ? ' · ' + row.version : '') }
  }) : []
  var platformLabels = state ? state.platforms.map(function (id) {
    return { value: id, label: lxPlatformName(id) }
  }) : []
  return h('section', { 'data-setting': 'lx.name', className: 'mp-set-card mp-lx-card', 'aria-busy': busy },
    h('div', { className: 'mp-set-card-head' },
      h('div', { className: 'mp-set-card-title' }, icon('music', 13), t('lx.name')),
      h(Switch, {
        value: enabled, label: t('lx.enable'), disabled: disabled || !state,
        onChange: function (value) { change({ action: 'enable', enabled: value }) },
      }),
    ),
    h('div', { className: 'mp-set-card-body' },
      h('p', { className: 'mp-set-desc' }, t('lx.notice')),
      enabled && active ? h(SetRow, {
        label: t('lx.script'), desc: [active.fileName, active.author].filter(Boolean).join(' · '),
      }, h(KitSelect, {
        label: t('lx.script'), value: active.id, options: scriptLabels, disabled: disabled || scriptLabels.length < 2,
        onChange: function (value) { if (value !== active.id) change({ action: 'selectScript', value: value }) },
      })) : null,
      enabled && active ? h(SetRow, { label: t('lx.platform'), desc: t('lx.use') },
        h(KitSelect, {
          label: t('lx.platform'), value: state.platform, options: platformLabels, disabled: disabled || platformLabels.length < 2,
          onChange: function (value) { if (value !== state.platform) change({ action: 'setPlatform', value: value }) },
        }),
      ) : null,
      enabled && !active ? h('p', { className: 'mp-set-desc' }, t('lx.files')) : null,
      !enabled && active ? h('p', { className: 'mp-set-desc' }, t('lx.retained', { n: state.scripts.length })) : null,
      pending ? h('p', { className: 'mp-set-desc', style: { overflowWrap: 'anywhere' } },
        pending.file ? t('lx.trust', { file: pending.file.name }) : t('lx.confirmRemove', { file: active.name })) : null,
      props.error ? h('p', { role: 'alert', className: 'mp-set-desc' }, props.error) : null,
      busy ? h('div', { role: 'status', className: 'mp-set-desc' }, h(Spinner), ' ', t('lx.working')) : null,
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' } },
        !state && !busy ? h(Button, { onClick: props.retry }, t('p3.retry')) : null,
        enabled && !pending && active ? h(Button, {
          variant: 'ghost', disabled: busy, onClick: function () { props.onPending({ remove: active.id }) },
        }, t('lx.remove')) : null,
        enabled && !pending ? h(Button, {
          variant: 'outline', disabled: busy || scriptLabels.length >= 16, onClick: props.choose,
        }, t('lx.choose')) : null,
        pending ? h(Button, {
          variant: 'ghost', disabled: busy, onClick: function () { props.onPending(null) },
        }, t('page.cancel')) : null,
        pending ? h(Button, {
          variant: 'primary', disabled: busy, onClick: props.confirm,
        }, pending.file ? t('lx.import') : t('lx.remove')) : null,
      ),
      enabled && scriptLabels.length >= 16 ? h('p', { className: 'mp-set-desc' }, t('lx.tooMany')) : null,
    ),
  )
}

function LxMusicSettings() {
  var [state, setState] = useState(null)
  var [pending, setPending] = useState(null)
  var [busy, setBusy] = useState(true)
  var [error, setError] = useState('')
  async function run(action) {
    setBusy(true)
    setError('')
    try {
      var next = await action()
      if (!Array.isArray(next?.scripts) || !Array.isArray(next.platforms)) {
        setState(null)
        setError(t('p3.loadFailed'))
        return
      }
      setState(next)
    } catch (err) {
      setError(lxMusicError(err))
    } finally {
      setPending(null)
      setBusy(false)
    }
  }
  function read() { return run(function () { return getJson(API + 'online/lxmusic') }) }
  useEffect(function () { void read() }, [])
  function choose() {
    var input = document.createElement('input') // dsh-ui-allow 仅调用系统文件选择器，触发按钮使用宿主 Button
    input.type = 'file'
    input.accept = '.js,.json,.txt'
    input.onchange = function () {
      var file = input.files && input.files[0]
      if (!file) return
      if (file.size > 4 * 1024 * 1024) { setError(t('lx.tooLarge')); return }
      setError('')
      setPending({ file: file })
    }
    input.click()
  }
  function change(payload) { return run(function () { return lxMusicChange(payload) }) }
  function confirm() {
    if (!pending || busy) return
    if (pending.remove) return change({ action: 'removeScript', value: pending.remove })
    var file = pending.file
    return run(async function () {
      return lxMusicChange({ action: 'importScript', fileName: file.name, content: await file.text() })
    })
  }
  return h(LxMusicCard, {
    state: state, pending: pending, busy: busy, error: error, onChange: change, onPending: setPending,
    retry: read, choose: choose, confirm: confirm,
  })
}
