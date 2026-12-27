/**
 * 播放控制页：Folia 的智能过渡 / 声音与设备 / 播放行为，以及插件自己的扩展。
 *
 * 从 settings.js 的 SettingsSheet 内部提出；依赖由 scope 显式传入，函数体不变。
 */

function playbackTab(scope) {
  var prefs = scope.prefs
  var sleepRemaining = scope.sleepRemaining
  var online = scope.online
  var audioFocus = scope.audioFocus
  var builtinLoudness = scope.builtinLoudness
  var outputDevices = scope.outputDevices
  var sinkSupported = scope.sinkSupported
  var patchPrefs = scope.patchPrefs
  var refreshOutputDevices = scope.refreshOutputDevices
    // Folia's 播放控制 page: 智能过渡 / 声音与设备 / 播放行为, then the plugin's own
    // extras (startup, online quality, reports, audio focus, sleep) in 插件.
    var reportSupported = availableSources().some(function (provider) { return provider !== 'navidrome' && supports(provider, 'playbackReports') })
    var crossfadeOn = crossfadeFadeSeconds(prefs) > 0
    // The mode is the only switch; `normalizeVolume` is the legacy mirror of it.
    var replayGainValue =
      prefs.replayGainMode === 'off' || prefs.replayGainMode === 'track' || prefs.replayGainMode === 'album'
        ? prefs.replayGainMode
        : 'auto'
    var queueAddBehavior = prefs.queueAddBehavior === 'next' ? 'next' : 'append'
    var wakeLockAvailable = typeof navigator !== 'undefined'
      && navigator.wakeLock !== null
      && typeof navigator.wakeLock === 'object'
      && typeof navigator.wakeLock.request === 'function'

    var transitionRows = [
      h(
        SetRow,
        {
          key: 'crossfade',
          label: t('settings.transition'),
          desc: t('settings.transitionNote'),
        },
        h(Switch, {
          label: t('settings.transition'),
          value: crossfadeOn,
          onChange: function (value) {
            // Separate switch: turning it back on keeps the chosen maximum (Folia's
            // automixEnabled beside crossfadeMaxSec).
            patchPrefs({ crossfadeEnabled: value })
          },
        }),
      ),
      h(SetRow, {
        key: 'automix',
        label: t('settings.automix'),
        desc: t(crossfadeOn ? 'settings.automixHint' : 'settings.automixRequiresTransition'),
      }, h(Switch, {
        label: t('settings.automix'),
        disabled: !crossfadeOn,
        value: crossfadeOn && prefs.automixEnabled === true,
        onChange: function (value) { patchPrefs({ automixEnabled: value }) },
      })),
      crossfadeOn && !prefs.automixEnabled
        ? h(
            SetRow,
            { key: 'crossfade-seconds', label: t('settings.crossfadeSeconds'), desc: t('settings.crossfadeSecondsHint') },
            h('input', {
              type: 'range',
              className: 'mp-range',
              min: CROSSFADE_MIN_SECONDS,
              max: CROSSFADE_MAX_SECONDS,
              step: 1,
              value: crossfadeFadeSeconds(prefs),
              onChange: function (event) { patchPrefs({ crossfadeSeconds: Number(event.target.value) }) },
            }),
            h('span', { className: 'mp-set-val' }, crossfadeFadeSeconds(prefs) + ' s'),
          )
        : null,
    ]

    var soundRows = [
      h(
        SetRow,
        {
          key: 'output-device',
          label: t('settings.outputDevice'),
          desc: !sinkSupported
            ? t('settings.outputDeviceUnsupported')
            : outputDevices.length === 0
              ? t('settings.outputDeviceLoadFailed')
              : t('settings.outputDeviceHint'),
        },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          h(IconButton, {
            icon: 'refresh',
            size: 15,
            title: t('settings.outputDeviceRefresh'),
            disabled: !sinkSupported,
            onClick: function () { refreshOutputDevices() },
          }),
          h(KitSelect, {
            value: prefs.audioOutputDeviceId || '',
            label: t('settings.outputDevice'),
            disabled: !sinkSupported || outputDevices.length === 0,
            options: [{ value: '', label: t('settings.outputDefault') }].concat(
              outputDevices.map(function (device) {
                return { value: device.id, label: device.label }
              }),
            ),
            onChange: function (value) {
              var next = String(value || '')
              patchPrefs({ audioOutputDeviceId: next })
              player.setOutputDevice(next)
            },
          }),
        ),
      ),
      h(
        SetRow,
        {
          key: 'replayGain',
          label: t('settings.replayGain'),
          desc: t('settings.replayGainModeDesc'),
        },
        h(KitSegmented, {
          id: 'mp-replay-gain-mode',
          value: replayGainValue,
          label: t('settings.replayGain'),
          options: [
            { value: 'off', label: t('settings.replayGainOff') },
            { value: 'auto', label: t('settings.replayGainAuto') },
            { value: 'track', label: t('settings.replayGainTrack') },
            { value: 'album', label: t('settings.replayGainAlbum') },
          ],
          onChange: function (value) {
            // Folia: only 智能平衡 measures loudness; the tag modes read the source's own
            // figures, and off applies neither. The engine decides at once and mirrors the
            // legacy on/off key for older builds.
            if (player && typeof player.setGainMode === 'function') player.setGainMode(String(value))
            else patchPrefs({ replayGainMode: String(value) })
          },
        }),
      ),
      h('div', { key: 'replay-status-hint', className: 'mp-set-hint' }, t('settings.replayGainStatus')),
      h(
        'div',
        {
          key: 'normalize-status',
          className: cx(
            'mp-set-status',
            replayGainValue === 'track' || replayGainValue === 'album'
              ? 'is-on'
              : replayGainValue === 'off'
                ? 'is-off'
                : builtinLoudness
                  ? 'is-on'
                  : 'is-bad',
          ),
        },
        h('i'),
        h(
          'span',
          null,
          replayGainValue === 'track' || replayGainValue === 'album'
            ? t('settings.replayGainTagMode')
            : replayGainValue === 'off'
              ? t('settings.volumeNormalizeOff')
              : builtinLoudness
                ? t('settings.volumeNormalizeReady')
                : t('settings.volumeNormalizeMissing'),
        ),
        replayGainValue === 'auto' && !builtinLoudness
          ? h('span', { className: 'mp-set-status-hint' }, t('settings.volumeNormalizeMissingHint'))
          : null,
      ),
      h(
        SetRow,
        {
          key: 'playback-fade',
          label: t('settings.playbackFade'),
          desc: t('settings.playbackFadeHint'),
        },
        h(Switch, {
          label: t('settings.playbackFade'),
          value: prefs.playbackFade !== false,
          onChange: function (value) {
            patchPrefs({ playbackFade: value })
            player.setPlaybackFade(value)
          },
        }),
      ),
    ]

    var behaviorRows = [
      h(SetRow, { key: 'filtered-only', label: t('settings.filteredOnly'), desc: t('settings.filteredOnlyHint') },
        h(Switch, { label: t('settings.filteredOnly'), value: prefs.trackClickPlaysFilteredOnly === true,
          onChange: function (value) { patchPrefs({ trackClickPlaysFilteredOnly: value }) },
        })),
      h(
        SetRow,
        {
          key: 'queue-add',
          label: t('settings.queueAddBehavior'),
          desc: t('settings.queueAddBehaviorDesc'),
        },
        h(KitSegmented, {
          id: 'mp-queue-add-behavior',
          value: queueAddBehavior,
          label: t('settings.queueAddBehavior'),
          options: [
            { value: 'append', label: t('settings.queueAppend') },
            { value: 'next', label: t('settings.queueNext') },
          ],
          onChange: function (value) {
            patchPrefs({ queueAddBehavior: String(value) === 'next' ? 'next' : 'append' })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'auto-skip',
          label: t('settings.autoSkipUnplayable'),
          desc: t('settings.autoSkipUnplayableDesc'),
        },
        h(Switch, {
          label: t('settings.autoSkipUnplayable'),
          value: prefs.autoSkipUnplayable === true,
          onChange: function (value) { patchPrefs({ autoSkipUnplayable: value }) },
        }),
      ),
      h(
        SetRow,
        {
          key: 'shuffle-round',
          label: t('settings.shuffleRoundNoRepeat'),
          desc: t('settings.shuffleRoundNoRepeatDesc'),
        },
        h(Switch, {
          label: t('settings.shuffleRoundNoRepeat'),
          value: prefs.shuffleRoundNoRepeat === true,
          onChange: function (value) { patchPrefs({ shuffleRoundNoRepeat: value }) },
        }),
      ),
      h(
        SetRow,
        {
          key: 'prevent-sleep',
          label: t('settings.preventSleep'),
          desc: t('settings.preventSleepDesc') + (wakeLockAvailable ? '' : ' ' + t('settings.preventSleepUnsupported')),
        },
        h(Switch, {
          label: t('settings.preventSleep'),
          value: prefs.preventSleepDuringPlayback === true,
          disabled: !wakeLockAvailable,
          onChange: function (value) {
            patchPrefs({ preventSleepDuringPlayback: value })
            if (player.refreshWakeLock) player.refreshWakeLock()
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'voice-input-pause',
          label: t('settings.voiceInputPause'),
          desc: t('settings.voiceInputPauseDesc') + (audioFocus.supported ? '' : ' ' + t('settings.audioFocusUnsupported')),
        },
        h(Switch, {
          value: prefs.voiceInputPause === true,
          label: t('settings.voiceInputPause'),
          disabled: !audioFocus.supported,
          onChange: function (value) { patchPrefs({ voiceInputPause: value }) },
        }),
      ),
    ]

    var pluginRows = [
      h(
        SetRow,
        { key: 'resume', label: t('settings.resumeOnStart') },
        h(Switch, {
          label: t('settings.resumeOnStart'),
          value: prefs.resumeOnStart === true,
          onChange: function (value) { patchPrefs({ resumeOnStart: value }) },
        }),
      ),
      h(
        SetRow,
        {
          key: 'auto',
          label: t('settings.autoResume'),
          // Folia restores and starts in one call; here the two are separate switches, so
          // the second one must say when it cannot do anything.
          desc: t('settings.autoResumeHint'),
        },
        h(Switch, {
          label: t('settings.autoResume'),
          value: prefs.autoResume === true,
          disabled: prefs.resumeOnStart !== true,
          onChange: function (value) { patchPrefs({ autoResume: value }) },
        }),
      ),
      h(
        SetRow,
        { key: 'per', label: t('settings.rememberPerTrack') },
        h(Switch, {
          label: t('settings.rememberPerTrack'),
          value: prefs.rememberPerTrack === true,
          onChange: function (value) { patchPrefs({ rememberPerTrack: value }) },
        }),
      ),
      h(
        SetRow,
        {
          key: 'online-quality',
          label: t('settings.onlineQuality'),
          desc: t('settings.onlineQualityDesc'),
        },
        h(KitSelect, {
          value: ['standard', 'high', 'lossless', 'hires'].indexOf(prefs.onlineQuality) >= 0 ? prefs.onlineQuality : 'standard',
          label: t('settings.onlineQuality'),
          options: [
            { value: 'standard', label: t('sheet.qStandard') },
            { value: 'high', label: t('sheet.qHigh') },
            { value: 'lossless', label: t('sheet.qLossless') },
            { value: 'hires', label: t('sheet.qHires') },
          ],
          onChange: function (value) { patchPrefs({ onlineQuality: String(value) }) },
        }),
      ),
      h(
        SetRow,
        {
          key: 'playback-reports',
          label: t('settings.playbackReports'),
          desc: t('settings.playbackReportsHint') + (reportSupported ? '' : ' ' + t('settings.playbackReportsUnavailable')),
        },
        h(Switch, {
          label: t('settings.playbackReports'),
          value: prefs.playbackReports === true,
          onChange: function (value) { patchPrefs({ playbackReports: value }) },
        }),
      ),
      h(
        SetRow,
        {
          key: 'navidrome-reports', label: t('reports.nas'), desc: t('reports.hint'),
        },
        h(Switch, { label: t('reports.nas'), value: prefs.navidromeReports === true,
          onChange: function (value) { patchPrefs({ navidromeReports: value }) } }),
      ),
      h(
        SetRow,
        {
          key: 'audio-focus-ducking',
          label: t('settings.audioFocusDucking'),
          desc: t('settings.audioFocusDuckingDesc'),
        },
        h(Switch, {
          value: prefs.audioFocusDucking !== false,
          label: t('settings.audioFocusDucking'),
          onChange: function (value) { patchPrefs({ audioFocusDucking: value }) },
        }),
      ),
      prefs.audioFocusDucking !== false
        ? h(
            SetRow,
            { key: 'audio-focus-level', label: t('settings.audioFocusDuckLevel'), desc: t('settings.audioFocusDuckLevelDesc') },
            h('input', {
              type: 'range',
              className: 'mp-range',
              min: 0,
              max: 100,
              step: 5,
              value: Math.round((isFinite(Number(prefs.audioFocusDuckLevel)) ? Number(prefs.audioFocusDuckLevel) : 0.3) * 100),
              onChange: function (event) {
                patchPrefs({ audioFocusDuckLevel: Number(event.target.value) / 100 })
              },
            }),
            h('span', { className: 'mp-set-val' }, Math.round((isFinite(Number(prefs.audioFocusDuckLevel)) ? Number(prefs.audioFocusDuckLevel) : 0.3) * 100) + '%'),
          )
        : null,
      prefs.audioFocusDucking !== false
        ? h(
            SetRow,
            { key: 'audio-focus-fade', label: t('settings.audioFocusFade'), desc: t('settings.audioFocusFadeDesc') },
            h('input', {
              type: 'range',
              className: 'mp-range',
              min: 0,
              max: 1000,
              step: 50,
              value: Number(prefs.audioFocusFadeMs) || 0,
              onChange: function (event) { patchPrefs({ audioFocusFadeMs: Number(event.target.value) }) },
            }),
            h('span', { className: 'mp-set-val' }, (Number(prefs.audioFocusFadeMs) || 0) + ' ms'),
          )
        : null,
      h(
        SetRow,
        { key: 'sleep', label: t('settings.sleepTimer') },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          h(KitSelect, {
            value: String(prefs.sleepTimerMinutes || 0),
            label: t('settings.sleepTimer'),
            options: [0, 15, 30, 60, 90].map(function (minutes) {
              return {
                value: String(minutes),
                label: minutes === 0 ? t('settings.sleepOff') : t('v2.minutes', { n: minutes }),
              }
            }),
            onChange: function (value) {
              var minutes = Number(value) || 0
              patchPrefs({
                sleepTimerMinutes: minutes,
                sleepDeadline: minutes > 0 ? Date.now() + minutes * 60000 : 0,
              })
            },
          }),
          sleepRemaining > 0
            ? h('span', { className: 'mp-set-val' }, t('v2.sleepRemaining', { time: fmtClock(sleepRemaining / 1000) }))
            : null,
          sleepRemaining > 0
            ? h(
                Button,
                {
                  variant: 'ghost',
                  onClick: function () {
                    patchPrefs({ sleepTimerMinutes: 0, sleepDeadline: 0 })
                  },
                },
                t('v2.sleepCancel'),
              )
            : null,
        ),
      ),
    ]

    return [
      settingsPageHead('settings.tabPlayback', prefs.hifiEnabled ? t('settings.hifiMetaOn') : t('settings.hifiMetaOff')),
      settingsGroup('transition', 'settings.groupTransition', transitionRows),
      settingsGroup('sound', 'settings.groupSound', soundRows),
      h('div', { key: 'hifi' }, h(HifiSettingsView)),
      settingsGroup('behavior', 'settings.groupBehavior', behaviorRows),
      settingsGroup('plugin', 'settings.groupPlugin', pluginRows),
    ]
  }
