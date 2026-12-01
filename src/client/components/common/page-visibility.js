/** Page visibility, mirroring Folia's background hold input: hidden/minimized pages must stop cosmetic work. */
function pageIsHidden() {
  return typeof document !== 'undefined' && document.visibilityState === 'hidden'
}

function usePageHidden() {
  var pair = useState(pageIsHidden())
  var hidden = pair[0]
  var setHidden = pair[1]
  useEffect(function () {
    function sync() { setHidden(pageIsHidden()) }
    document.addEventListener('visibilitychange', sync)
    return function () { document.removeEventListener('visibilitychange', sync) }
  }, [])
  return hidden
}
