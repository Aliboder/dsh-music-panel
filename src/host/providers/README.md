# Third-party providers

`navidrome.js` and `vendor/qrcode.mjs` are ported from the MIT-licensed project
[kendu76/dsh-music-player](https://github.com/kendu76/dsh-music-player)
(see `LICENSE` in this directory for the original license text).

## Built-in source modules

`sources/index.js` lists the trusted module entry points shipped with the plugin.
The Host activates them synchronously before exposing HTTP. Each module owns its
registration and cleanup. A failed activation is logged and the remaining modules
continue loading. The registry contains only available sources.

- NetEase Cloud Music, QQ Music, Bodian and Qishui use `sources/folia-bridge/module.js`.
  Their Folia manifests, main and client entries are compiled into separate bundles.
- KuGou maps the upstream `kugou` ID to the existing `kugouLite` ID in
  `sources/kugou-folia/module.js`. Its capability table lives with the module.
- FnMusic connects to a user-configured NAS via the upstream Folia client and
  main bridge. Only Host code sees the session token. The browser reads covers
  and audio by id, and audio responses bypass the shared media cache.
- NetEase, QQ, KuGou, Bodian, FnMusic and Qishui expose a generated capability table
  before first use. Run `node scripts/build-source-info.mjs` when their surfaces change.
- LX Music loads its saved configuration asynchronously. The management endpoint
  remains available while disabled. Only an enabled source with an active script
  appears in the registry. Imported scripts run in the LX sandbox.
- `sources/navidrome/module.js` adapts the OpenSubsonic client in `navidrome.js`.
  The local module in `sources/local.js` receives the scanner and lyrics reader from DSH.

`sources/modules.js` limits each module to its own ID and releases only the instance
it registered. `sources/omni.js` routes calls to registered sources. KuGou and Navidrome each inject their own
protocol into `sources/adapter.js`. The HTTP layer obtains account state, playback
fallbacks, cover art and ReplayGain through the registry.

These endpoints are unofficial and can change or rate-limit at any time.
Failures must stay inside the online view and never affect the local library.
