/**
 * 面板数据层共用的 UI 原语：菜单、页头、空态、骨架、行/列表/网格/大卡。
 */

/* ============================================================
   menus
   ============================================================ */

function P3PageHead(props) {
  var count = props.count || ''
  return h(
    'div',
    { className: 'mpv3-page-head' },
    h(
      'div',
      { className: 'mpv3-page-head-main' },
      h('h1', { className: 'mpv3-page-title' }, props.title),
      count !== '' ? h('span', { className: 'mpv3-page-count' }, count) : null,
    ),
    props.actions ? h('div', { className: 'mpv3-page-actions' }, props.actions) : null,
  )
}

function P3Empty(props) {
  return h(
    'div',
    { className: 'mpv3-empty-wrap' },
    h(
      'div',
      { className: 'mpv3-empty' },
      icon(props.icon || 'music', 28),
      h('strong', null, props.title || ''),
      props.hint
        ? h('span', { title: props.hintTitle ? String(props.hintTitle) : undefined }, props.hint)
        : null,
      props.actions ? h('div', { className: 'mpv3-empty-actions' }, props.actions) : null,
    ),
  )
}

function P3Skeleton(props) {
  var count = props.count || 8
  var rows = []
  for (var i = 0; i < count; i += 1) {
    rows.push(h('div', { key: i, className: 'mpv3-skeleton-row' },
      h('span', { className: 'mpv3-skeleton mpv3-skeleton-cover' }),
      h('span', { className: 'mpv3-skeleton-main' },
        h('span', { className: 'mpv3-skeleton mpv3-skeleton-line', style: { width: (34 + (i % 3) * 9) + '%' } }),
        h('span', { className: 'mpv3-skeleton mpv3-skeleton-line', style: { width: (18 + (i % 2) * 7) + '%' } }),
      ),
      h('span', { className: 'mpv3-skeleton mpv3-skeleton-time' }),
    ))
  }
  return h('div', { className: 'mpv3-skeleton-list' }, rows)
}

function p3Gradient(text) {
  var hash = 0
  var value = String(text || '')
  for (var i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) | 0
  var index = Math.abs(hash) % 6
  var colors = [
    'linear-gradient(135deg,#4b6bff,#8b5cf6)',
    'linear-gradient(135deg,#ff6b6b,#ffa14a)',
    'linear-gradient(135deg,#0f9b8e,#43e0b0)',
    'linear-gradient(135deg,#f7b733,#fc4a1a)',
    'linear-gradient(135deg,#8e2de2,#4a00e0)',
    'linear-gradient(135deg,#2b5876,#4e4376)',
  ]
  return colors[index]
}

function p3Initial(value) {
  var text = String(value || '').trim()
  if (text === '') return '·'
  return Array.from(text)[0] || '·'
}

function P3Hero(props) {
  return h('div', { className: 'mpv3-hero' },
    h('div', { className: cx('mpv3-hero-cover', props.round && 'is-round'), style: props.coverSrc ? undefined : { background: p3Gradient(props.title) } },
      props.coverSrc ? h('img', { src: props.coverSrc, alt: '', loading: 'lazy', decoding: 'async' }) : h('span', null, p3Initial(props.title)),
    ),
    h('div', { className: 'mpv3-hero-info' },
      h('div', { className: 'mpv3-hero-eyebrow' }, props.eyebrow || ''),
      h('h1', { className: 'mpv3-hero-title' }, props.title),
      h('div', { className: 'mpv3-hero-meta' }, props.meta || null),
      h('div', { className: 'mpv3-hero-actions' }, props.actions || null),
    ),
  )
}

