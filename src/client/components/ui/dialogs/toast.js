/**
 * Split from src/client/components/ui/dialogs.js.
 */
function Toast(props) {
  var toast = useStore(toastStore)
  var HostToast = hostComponent('Toast')
  if (HostToast !== null && toast.text !== '') {
    return h(HostToast, {
      key: toast.seq,
      text: toast.text,
      holdMs: 1800,
      onDone: function () {
        if (toastStore.get().seq === toast.seq) toastStore.set({ text: '', seq: toast.seq })
      },
    })
  }
  return h(
    'div',
    { className: cx('mp-toast', toast.text !== '' && 'is-on'), role: 'status' },
    toast.text,
  )
}
