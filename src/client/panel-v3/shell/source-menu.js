// 来源顺序固定。Host Menu 负责滚动、子菜单避让、键盘移动和焦点归还。
function P3SourceMenu(props) {
  if (!props.open) return null
  var source = props.source
  var info = p3SourceInfo(source)
  var name = p3SourceLabel(source)
  var Menu = hostComponent('Menu')
  var Dot = hostComponent('StateDot')
  function actionLabel(glyph, label, detail) {
    return h('span', { className: 'mpv3-source-row' },
      h('span', { className: 'mpv3-source-mark' }, icon(glyph, 16)),
      h('span', { className: 'mpv3-source-title' }, label),
      detail ? h('span', { className: 'mpv3-source-status' }, detail) : null)
  }
  var items = p3SourceList().map(function (item) {
    var active = source === item.id
    var busy = item.pending || p3SourceChecking(item.id)
    var account = !item.local && item.id !== 'lxmusic'
    var status = item.pending ? t('p3.statusLoading') : p3SourceStatus(item.id)
    if (item.local && props.library?.phase === 'ready' && Array.isArray(props.library.tracks)) {
      status = t('page.trackCount', { n: props.library.tracks.length })
    }
    var state = busy ? 'ongoing' : p3SourceLoggedIn(item.id) ? 'done' : 'idle'
    if (account && state === 'idle' && p3SourceInfo(item.id).error === 'auth-required') {
      state = 'warning'
      status = t('login.rowRanOut')
    }
    return {
      id: item.id,
      disabled: item.pending === true,
      label: h('span', { className: cx('mpv3-source-row', active && 'is-current') },
        h('span', { className: 'mpv3-source-mark' }, item.local ? icon('hardDrive', 18) : providerLogo(item.id, 20)),
        h('span', { className: 'mpv3-source-title', title: item.name }, item.name),
        active ? h('span', { className: 'mpv3-source-check', role: 'img', 'aria-label': t('p3.currentSource') }, icon('check', 15)) : null,
        h('span', { className: 'mpv3-source-status' },
          account && Dot ? h(Dot, { state: state, size: busy ? 11 : 6 }) : null,
          status)),
    }
  })

  var footer = []
  var selected = [source]
  var server = source === 'navidrome' || source === 'fnmusic'
  if (source === 'lxmusic') {
    if (props.platforms.length > 1) {
      selected.push('lx-' + info.platform)
      footer.push({
        id: 'platforms', disabled: !!props.pending,
        label: actionLabel('search', t('lx.platform'), lxPlatformName(info.platform)),
        submenu: props.platforms.map(function (id) {
          return { id: 'lx-' + id, label: lxPlatformName(id) }
        }),
      })
    }
  } else if (source !== 'local' && !p3SourceChecking(source)) {
    if (p3SourceLoggedIn(source)) {
      var avatar = p3AccountPictureSrc(info.avatarUrl)
      var nickname = info.nickname || name
      footer.push({
        id: 'account',
        label: h('span', { className: 'mpv3-source-row mpv3-source-account' },
          h('span', { className: 'mpv3-source-mark' },
            h('span', { className: 'mpv3-source-face', 'aria-hidden': 'true' },
              h(Cover, { bare: true, src: avatar, fallback: p3Initial(nickname) }))),
          h('span', { className: 'mpv3-source-title', title: nickname }, nickname),
          h('span', { className: 'mpv3-source-status' }, t('p3.sourceAccount'))),
        submenu: [
          { id: 'relogin', label: server ? t('p3.sourceConnection') : t('p3.relogin'), icon: icon(server ? 'server' : 'refresh', 16) },
          { id: 'logout', label: t('p3.logout'), icon: icon('logout', 16), danger: true },
        ],
      })
    } else {
      footer.push({ id: 'login', label: actionLabel(server ? 'server' : 'user',
        t(server ? 'p3.sourceConfigure' : 'p3.sourceLogin', { source: name })) })
    }
  }
  footer.push({ id: 'manage', label: actionLabel('settings', t('p3.manageSources')) })

  // 非 DSH 的测试宿主沿用已有的平铺菜单，子项直接列出。
  if (!Menu) return h(P3Menu, {
    open: true, anchor: props.anchorRef.current, align: 'left', onClose: props.onClose,
    items: items.concat([{ id: 'divider', separator: true }], footer.flatMap(function (item) {
      return item.submenu || [item]
    })).map(function (item) {
      return { key: item.id, label: item.label, disabled: item.disabled, danger: item.danger, separator: item.separator }
    }),
    onSelect: function (item) { props.onSelect(item.key) },
  })
  return h(Menu, {
    open: true, anchorRef: props.anchorRef, portal: true, align: 'start', autoFocus: true,
    listClassName: 'mpv3-source-menu', selection: 'fill', selectedIds: selected,
    items: [{ type: 'label', id: 'heading', text: t('p3.switchSource') }].concat(items),
    footer: footer, submenuBackLabel: t('page.back'),
    returnFocus: function () { return props.anchorRef.current?.querySelector('button') },
    onSelect: props.onSelect, onClose: props.onClose,
  })
}
