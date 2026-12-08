/**
 * Split from src/client/components/ui/dialogs.js.
 */
function ConfirmDialog(props) {
  var layer = props.layer
  return h(
    KitModal,
    {
      title: layer.props.title || '',
      small: true,
      onClose: popLayer,
      footer: [
        h(Button, { key: 'cancel', variant: 'ghost', onClick: function () { popLayer() } }, t('page.cancel')),
        h(
          Button,
          {
            key: 'ok',
            variant: 'primary',
            onClick: function () {
              var action = layer.props.onConfirm
              popLayer()
              if (typeof action === 'function') action()
            },
          },
          t('page.done'),
        ),
      ],
    },
    h('p', { className: 'mp-kit-text' }, layer.props.text || ''),
  )
}
