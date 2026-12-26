/**
 * 面板数据层共用的 UI 原语：菜单、页头、空态、骨架、行/列表/网格/大卡。
 */

/* ============================================================
   menus
   ============================================================ */

function P3PageHead(props) {
  var count = props.count ?? ''
  return h(
    'div',
    { className: 'mpv3-page-head' },
    h(
      'div',
      { className: 'mpv3-page-head-main' },
      h('h1', { className: 'mpv3-page-title', title: typeof props.title === 'string' ? props.title : undefined }, props.title),
      count !== '' ? h('span', { className: 'mpv3-page-count' }, count) : null,
    ),
    props.actions ? h('div', { className: 'mpv3-page-actions' }, props.actions) : null,
  )
}

function P3Empty(props) {
  return h(
    'div',
    { className: 'mpv3-empty-wrap', role: 'status' },
    h(
      'div',
      { className: 'mpv3-empty' },
      h('div', { className: 'mpv3-empty-icon', 'aria-hidden': 'true' }, icon(props.icon || 'music', 28)),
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
  var status = { role: 'status', 'aria-busy': true, 'aria-label': t('v2.loading') }
  if (props.grid) {
    return h('div', Object.assign({ className: 'mpv3-grid mpv3-loading-grid' }, status),
      Array.from({ length: count }, function (_, i) {
        return h('div', { key: i, 'aria-hidden': 'true' },
          h('div', { className: 'mpv3-skeleton mpv3-card-cover' }),
          h('div', { className: 'mpv3-skeleton mpv3-skeleton-line' }))
      }))
  }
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
  return h('div', Object.assign({ className: 'mpv3-skeleton-list' }, status), rows)
}

function p3Gradient(text) {
  var hash = 0
  var value = String(text || '')
  for (var i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) | 0
  // 沿用相同标题生成相同封面的规则，色彩和明暗由宿主决定。
  var tones = ['var(--dsw-alias-state-business-primary)', 'var(--dsw-alias-state-success-primary)', 'var(--dsw-alias-label-secondary)', 'var(--dsw-alias-state-warn-primary)']
  var tone = tones[Math.abs(hash) % tones.length]
  return 'linear-gradient(145deg,color-mix(in srgb,' + tone + ' 26%,var(--dsw-alias-bg-layer-2)),color-mix(in srgb,' + tone + ' 6%,var(--dsw-alias-bg-layer-1)))'
}

// 所有封面格都保留原尺寸，拿不到图片时显示图标或首字。图片地址改变后重新尝试。
function P3Artwork(props) {
  return h(Cover, {
    bare: true, src: props.src,
    fallback: h('span', { className: 'mpv3-artwork-fallback', 'aria-hidden': 'true' },
      props.initial || icon(props.glyph || 'disc', props.size || 24)),
  })
}

function p3Initial(value) {
  var text = String(value || '').trim()
  if (text === '') return '·'
  return Array.from(text)[0] || '·'
}

function P3Hero(props) {
  return h('div', { className: 'mpv3-hero' },
    h('div', { className: cx('mpv3-hero-cover', props.round && 'is-round'), style: { background: p3Gradient(props.title) } },
      h(P3Artwork, { src: props.coverSrc, initial: p3Initial(props.title) }),
    ),
    h('div', { className: 'mpv3-hero-info' },
      h('div', { className: 'mpv3-hero-eyebrow' }, props.eyebrow || ''),
      h('h1', { className: 'mpv3-hero-title', title: props.title }, props.title),
      h('div', { className: 'mpv3-hero-meta' }, props.meta || null),
      props.actions ? h('div', { className: 'mpv3-hero-actions' }, props.actions) : null,
    ),
  )
}

