/**
 * Split from src/client/components/ui/settings.js.
 */
function HifiSettings() {
  var prefs = usePrefs()
  var statusPair = useState(null)
  var status = statusPair[0]
  var setStatus = statusPair[1]
  var devicesPair = useState([])
  var devices = devicesPair[0]
  var setDevices = devicesPair[1]
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]
  var errorPair = useState('')
  var error = errorPair[0]
  var setError = errorPair[1]
  var lastStatusRef = useRef('')
  var devicesLoadedRef = useRef(false)
  var statusFailuresRef = useRef(0)
  var helpPair = useState(false)
  var helpOpen = helpPair[0]
  var setHelpOpen = helpPair[1]
  var helpPromptPair = useState('')
  var helpPrompt = helpPromptPair[0]
  var setHelpPrompt = helpPromptPair[1]
  var helpBusyPair = useState(false)
  var helpBusy = helpBusyPair[0]
  var setHelpBusy = helpBusyPair[1]
  var helpErrorPair = useState('')
  var helpError = helpErrorPair[0]
  var setHelpError = helpErrorPair[1]
  var helpCopiedPair = useState(false)
  var helpCopied = helpCopiedPair[0]
  var setHelpCopied = helpCopiedPair[1]
  var helpTextRef = useRef(null)
  function patchPrefs(patch) {
    setPrefs(patch)
  }
  var download = status && status.download ? status.download : null
  var installing = !!(download && download.installing)
  var phase = download && typeof download.phase === 'string' ? download.phase : ''

  function refresh(force) {
    return hifiStatus(force === true)
      .then(function (body) {
        statusFailuresRef.current = 0
        var key = JSON.stringify(body.status || null)
        if (key !== lastStatusRef.current) {
          lastStatusRef.current = key
          setStatus(body.status || null)
        }
        if (body.status && body.status.available === true && devicesLoadedRef.current !== true) {
          devicesLoadedRef.current = true
          hifiDevices()
            .then(function (answer) { setDevices(Array.isArray(answer.devices) ? answer.devices : []) })
            .catch(function () { devicesLoadedRef.current = false; setDevices([]) })
        }
        return body
      })
      .catch(function (problem) {
        setError(String(problem && problem.message ? problem.message : problem))
        // A status request that keeps failing must not leave the row saying "installing"
        // forever; after a few misses show the runtime as unknown and let the user retry.
        statusFailuresRef.current += 1
        if (statusFailuresRef.current >= 3) {
          setStatus(function (current) {
            return current && current.download ? Object.assign({}, current, { download: Object.assign({}, current.download, { installing: false }) }) : current
          })
        }
      })
  }

  useEffect(function () { void refresh(false) }, [])
  useEffect(
    function () {
      if (!installing) return undefined
      var timer = setInterval(function () { void refresh(false) }, 1000)
      return function () { clearInterval(timer) }
    },
    [installing],
  )

  function cancelInstall() {
    setBusy(true)
    hifiInstallCancel()
      .then(function () { return refresh(false) })
      .catch(function (problem) { setError(String(problem && problem.message ? problem.message : problem)) })
      .finally(function () { setBusy(false) })
  }

  function install() {
    setBusy(true)
    setError('')
    hifiInstall()
      .then(function () { mpHifiReset(); devicesLoadedRef.current = false; return refresh(false) })
      .catch(function (problem) { setError(String(problem && problem.message ? problem.message : problem)) })
      .finally(function () { setBusy(false) })
  }

  /**
   * Manual-install help: the host generates a Chinese prompt from the mpv manifest (version,
   * URL, SHA256, runtime directory, FOLIA_MPV_PATH) plus the current detection state; the
   * listener copies it into a DSH session and that agent does the install.
   */
  function openInstallHelp() {
    setHelpOpen(true)
    setHelpBusy(true)
    setHelpError('')
    setHelpCopied(false)
    hifiInstallHelp()
      .then(function (body) { setHelpPrompt(String((body && body.prompt) || '')) })
      .catch(function (problem) { setHelpError(String(problem && problem.message ? problem.message : problem)) })
      .finally(function () { setHelpBusy(false) })
  }

  function closeInstallHelp() {
    setHelpOpen(false)
  }

  function copyInstallHelp() {
    if (helpPrompt === '') return
    function copied() {
      setHelpCopied(true)
      showToast(t('settings.hifiHelpCopied'))
      setTimeout(function () { setHelpCopied(false) }, 1600)
    }
    function fallbackCopy() {
      var node = helpTextRef.current
      if (node === null) return
      node.focus()
      node.select()
      try {
        document.execCommand('copy')
        copied()
      } catch (problem) {
        setHelpError(String(problem && problem.message ? problem.message : problem))
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(helpPrompt).then(copied).catch(fallbackCopy)
      return
    }
    fallbackCopy()
  }

  function recheckInstallHelp() {
    void refresh(true).then(function () { showToast(t('settings.hifiHelpRechecked')) })
  }

  function pushConfig(overrides) {
    patchPrefs(overrides || {})
    // 先把「改动后的设置」合并出来，再映射成 Host 认的字段。
    // 之前直接把 overrides（hifiXxx 命名）塞进 Host 配置，Host 收到的一直是旧值，
    // 只有重新打开设置页/重载后才生效——这就是「关了再开才能调」的来源。
    var merged = Object.assign({}, prefs, overrides || {})
    var currentVolume = 1
    try { currentVolume = Math.max(0, Math.min(1, Number(player.getSnapshot().volume) || 1)) } catch (error) { currentVolume = 1 }
    hifiConfigure({
      audioDevice: typeof merged.hifiDevice === 'string' && merged.hifiDevice !== '' ? merged.hifiDevice : 'auto',
      exclusive: merged.hifiExclusive !== false,
      dsdMode: merged.hifiDsdMode === 'dop' ? 'dop' : 'pcm',
      softwareVolume: merged.hifiSoftwareVolume === true,
      volume: Math.round(Math.cbrt(currentVolume) * 1000) / 10,
      muted: false,
    }).catch(function (problem) {
      setError(String(problem && problem.message ? problem.message : problem))
    })
  }

  function formatMega(bytes) {
    var value = Number(bytes)
    if (!isFinite(value) || value <= 0) return ''
    return String(Math.round(value / 104857.6) / 10) + ' MB'
  }
  function installStatusText() {
    if (phase === 'downloading') {
      var received = Number(download && download.receivedBytes) || 0
      var total = Number(download && download.totalBytes) || 0
      var label = t('settings.hifiDownloading')
      if (total > 0) {
        var percent = Math.max(0, Math.min(100, Math.round((received * 100) / total)))
        return label + ' ' + percent + '% · ' + formatMega(received) + ' / ' + formatMega(total)
      }
      return received > 0 ? label + ' · ' + formatMega(received) : label
    }
    if (phase === 'verifying') return t('settings.hifiVerifying')
    if (phase === 'extracting') return t('settings.hifiExtracting')
    if (phase === 'error') {
      var code = download && download.errorCode ? String(download.errorCode) : ''
      if (code === 'UNSUPPORTED_PLATFORM') return t('settings.hifiUnsupported')
      return t('settings.hifiInstallFailed') + (code ? ' · ' + code : '')
    }
    return t('settings.hifiInstalling')
  }
  var runtimeText = '—'
  if (status) {
    if (installing) {
      runtimeText = installStatusText()
    } else if (status.available === true) {
      runtimeText = 'mpv ' + String(status.version || '') + ' · ' + (status.source === 'downloaded' ? t('settings.hifiInstalled') : String(status.source || ''))
    } else if (phase === 'error') {
      runtimeText = installStatusText()
    } else {
      runtimeText = t('settings.hifiRuntimeMissing')
    }
  }

  var deviceOptions = [{ value: 'auto', label: t('settings.hifiDeviceAuto') }]
  for (var deviceAt = 0; deviceAt < devices.length; deviceAt += 1) {
    var device = devices[deviceAt]
    if (!device || !device.name || device.name === 'auto') continue
    deviceOptions.push({ value: String(device.name), label: String(device.description || device.name) })
  }

  function group(key, labelKey, rows, foot) {
    return h(
      'section',
      { key: key, 'data-setting': labelKey, className: 'mp-set-group' },
      h('div', { className: 'mp-set-group-head' }, h('span', { className: 'mp-set-label' }, t(labelKey))),
      h('div', { className: 'mp-set-card' }, h('div', { className: 'mp-set-card-body' }, rows)),
      foot ? h('div', { key: 'foot', className: 'mp-set-foot' }, foot) : null,
    )
  }

  var runtimeRows = [
    h(
      SetRow,
      { key: 'hifi-enabled', label: t('settings.hifiEnabled'), desc: t('settings.hifiEnabledDesc') },
      h(Switch, { label: t('settings.hifiEnabled'), value: prefs.hifiEnabled, onChange: function (value) { mpHifiReset(); patchPrefs({ hifiEnabled: value }) } }),
    ),
    h(
      SetRow,
      { key: 'hifi-runtime', label: t('settings.hifiRuntime'), desc: runtimeText },
      h(Button, {
        variant: 'outline',
        size: 'sm',
        disabled: busy || installing,
        onClick: install,
      }, installing
        ? t('settings.hifiInstalling')
        : (phase === 'error' ? t('settings.hifiRetry') : (status && status.available === true ? t('settings.hifiReinstall') : t('settings.hifiInstall')))),
      installing ? h(Button, { variant: 'ghost', size: 'sm', disabled: busy, onClick: cancelInstall }, t('settings.hifiCancel')) : null,
      h(Button, { variant: 'ghost', size: 'sm', onClick: openInstallHelp }, t('settings.hifiHelp')),
    ),
  ]

  var outputRows = [
    h(
      SetRow,
      { key: 'hifi-exclusive', label: t('settings.hifiExclusive'), desc: t('settings.hifiExclusiveDesc') },
      h(Switch, { label: t('settings.hifiExclusive'), value: prefs.hifiExclusive, onChange: function (value) { pushConfig({ hifiExclusive: value }) } }),
    ),
    h(
      SetRow,
      { key: 'hifi-device', label: t('settings.hifiDevice'), desc: t('settings.hifiDeviceDesc') },
      h(KitSelect, {
        value: prefs.hifiDevice,
        label: t('settings.hifiDevice'),
        options: deviceOptions,
        onChange: function (value) { pushConfig({ hifiDevice: String(value) }) },
      }),
    ),
    h(
      SetRow,
      { key: 'hifi-dsd', label: t('settings.hifiDsd'), desc: t('settings.hifiDsdDesc') },
      h(KitSelect, {
        value: prefs.hifiDsdMode,
        label: t('settings.hifiDsd'),
        options: [
          { value: 'pcm', label: t('settings.hifiDsdPcm') },
          { value: 'dop', label: t('settings.hifiDsdDop') },
        ],
        onChange: function (value) { pushConfig({ hifiDsdMode: String(value) }) },
      }),
    ),
    h(
      SetRow,
      { key: 'hifi-software-volume', label: t('settings.hifiSoftwareVolume'), desc: t('settings.hifiSoftwareVolumeDesc') },
      h(Switch, { label: t('settings.hifiSoftwareVolume'), value: prefs.hifiSoftwareVolume, onChange: function (value) { pushConfig({ hifiSoftwareVolume: value }) } }),
    ),
  ]

  return h(
    'div',
    { className: 'mp-hifi-settings' },
    group('hifi', 'settings.hifiGroup', runtimeRows),
    prefs.hifiEnabled ? group('hifi-output', 'settings.hifiOutput', outputRows, t('settings.hifiScope')) : null,
    error ? h('div', { className: 'mp-set-foot' }, error) : null,
    helpOpen
      ? h(
          KitModal,
          {
            title: t('settings.hifiHelpTitle'),
            onClose: closeInstallHelp,
            footer: [
              h(Button, { key: 'close', variant: 'ghost', onClick: closeInstallHelp }, t('settings.hifiHelpClose')),
              h(Button, { key: 'recheck', onClick: recheckInstallHelp }, t('settings.hifiHelpRecheck')),
              h(Button, {
                key: 'copy',
                variant: 'primary',
                disabled: helpBusy || helpPrompt === '',
                onClick: copyInstallHelp,
              }, helpCopied ? t('settings.hifiHelpCopied') : t('settings.hifiHelpCopy')),
            ],
          },
          h(
            'div',
            { className: 'mp-hifi-help' },
            h('p', { className: 'mp-hifi-help-intro' }, t('settings.hifiHelpIntro')),
            helpBusy
              ? h('p', { className: 'mp-hifi-help-intro' }, t('settings.hifiHelpLoading'))
              : helpError !== ''
                ? h('p', { className: 'mp-hifi-help-intro' }, helpError)
                : h('textarea', {
                    ref: helpTextRef,
                    className: 'mp-hifi-help-prompt',
                    readOnly: true,
                    spellCheck: false,
                    value: helpPrompt,
                    onFocus: function (event) { event.currentTarget.select() },
                  }),
          ),
        )
      : null,
  )
}

var HifiSettingsView = typeof React !== 'undefined' && React !== null && typeof React.memo === 'function'
  ? React.memo(HifiSettings)
  : HifiSettings
