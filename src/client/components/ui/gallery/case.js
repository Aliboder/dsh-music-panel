/**
 * 单个用例：适配器名、实时控件与可复制的调用。
 */
/**
 * One reference case: the adapter name, the live control, and the exact call to copy.
 *
 * This is the page AI (and people) should port from: `adapter` names the wrapper in
 * primitives.js, `code` is the canonical call with its real props, and the live row above
 * shows both paths — the host component when the host exposes it, the local fallback
 * otherwise (主题与组件开发规范 §3.4).
 */
function GalleryCase(props) {
  return h(
    'div',
    { className: cx('mp-gallery-case', props.wide === true && 'is-wide'), 'data-adapter': props.adapter || undefined },
    h(
      'div',
      { className: 'mp-gallery-case-title' },
      props.title,
      props.adapter ? h('span', { className: 'mp-gallery-adapter' }, props.adapter) : null,
    ),
    h('div', { className: 'mp-gallery-row' }, props.children),
    props.code ? h('pre', { className: 'mp-gallery-code' }, h('code', null, props.code)) : null,
  )
}
