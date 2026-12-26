/**
 * 设置页共享的排版原语：页面头与分组卡片。
 */
function settingsPageHead(titleKey, meta) {
  return h(
    'div',
    { key: 'head', className: 'mp-set-page-head' },
    h('h2', null, t(titleKey)),
    meta ? h('span', { className: 'mp-set-page-meta' }, meta) : null,
  )
}

function settingsGroup(key, labelKey, rows, foot, action) {
  return h(
    'section',
    { key: 'group-' + key, 'data-setting': labelKey, className: 'mp-set-group' },
    h(
      'div',
      { className: 'mp-set-group-head' },
      h('span', { className: 'mp-set-label' }, t(labelKey)),
      action || null,
    ),
    h('div', { className: 'mp-set-card' }, h('div', { className: 'mp-set-card-body' }, rows)),
    foot ? h('div', { key: 'foot', className: 'mp-set-foot' }, foot) : null,
  )
}
