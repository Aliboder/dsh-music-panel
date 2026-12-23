/**
 * Split from src/client/components/ui/dialogs.js.
 */
function ConfirmDialog(props) {
  var layer = props.layer
  var buttons = [
    h(Button, { key: 'cancel', variant: 'ghost', onClick: function () { popLayer() } }, t('page.cancel')),
    layer.props.alternative ? h(Button, {
      key: 'alternative',
      variant: 'outline',
      onClick: function () {
        popLayer()
        layer.props.alternative.run()
      },
    }, layer.props.alternative.label) : null,
    h(
      Button,
      {
        key: layer.props.warning ? 'warning' : 'ok',
        variant: 'primary',
        className: layer.props.warning ? 'mp-data-danger-btn' : undefined,
        onClick: function () {
          var action = layer.props.onConfirm
          popLayer()
          if (typeof action === 'function') action()
        },
      },
      layer.props.confirmLabel || t('page.done'),
    ),
  ]
  return h(
    KitModal,
    {
      title: layer.props.title || '',
      warning: layer.props.warning,
      small: !layer.props.alternative,
      onClose: popLayer,
      footer: layer.props.alternative
        ? h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' } }, buttons)
        : buttons,
    },
    h('p', { className: 'mp-kit-text' }, layer.props.text || ''),
  )
}
