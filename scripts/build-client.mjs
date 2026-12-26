#!/usr/bin/env node
/**
 * Build client.js (entry) and the on-demand chunks from src/ fragments.
 *
 * The shipped artifact stays a single zero-build script for the host; this
 * script only concatenates the sources in an explicit order and fails on
 * duplicate top-level declarations (the 0.11.1 client had two).
 *
 * Fragments listed in src/client/chunks.json are removed from client.js and
 * emitted as `client.<name>.js` beside it, loaded by DSH's
 * `require.async('./client.<name>.js')` on first use. Chunk bodies are
 * minified; the entry stays readable. Rules: A_other/docs/客户端分包方案.md.
 *
 *   node scripts/build-client.mjs            # write client.js + chunks
 *   node scripts/build-client.mjs --check    # fail if any artifact is stale
 */

import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { transform } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const PKG = JSON.parse(readFileSync(join(HERE, '..', 'package.json'), 'utf8'))
const ROOT = resolve(HERE, '..')
const OUT = join(ROOT, 'client.js')
const MODULE_ID = 'dsh-music-panel'

/** Explicit order comes from src/client/manifest.json; never infer from prefixes. */
const MANIFEST = join(ROOT, 'src/client/manifest.json')
function readManifest() {
  const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))
  if (manifest === null || manifest.version !== 1 || !Array.isArray(manifest.fragments)) {
    throw new Error('src/client/manifest.json must be { version: 1, fragments: [] }')
  }
  if (manifest.fragments.length === 0) throw new Error('client manifest is empty')
  const seen = new Set()
  for (const relative of manifest.fragments) {
    if (typeof relative !== 'string' || relative === '' || relative.includes('..')) {
      throw new Error(`invalid fragment path: ${relative}`)
    }
    if (seen.has(relative)) throw new Error(`duplicate fragment: ${relative}`)
    seen.add(relative)
  }
  return manifest.fragments
}
const FILES = readManifest()

/**
 * Chunked fragments: `chunks.json` moves them out of the entry into
 * `client.<name>.js`. Each chunked path must still appear in the manifest, so
 * moving one between entry and chunk is always an explicit edit of both.
 */
const CHUNKS = join(ROOT, 'src/client/chunks.json')
const CHUNK_FILE = /^client\.[A-Za-z0-9][A-Za-z0-9._-]*\.js$/
function readChunks() {
  const raw = JSON.parse(readFileSync(CHUNKS, 'utf8'))
  if (raw === null || raw.version !== 1 || typeof raw.chunks !== 'object' || raw.chunks === null) {
    throw new Error('src/client/chunks.json must be { version: 1, chunks: { name: [fragment] } }')
  }
  const chunks = new Map()
  const claimed = new Set()
  for (const [name, files] of Object.entries(raw.chunks)) {
    if (!/^[a-z][a-z0-9-]*$/.test(name)) throw new Error(`invalid chunk name: ${name}`)
    if (!CHUNK_FILE.test(`client.${name}.js`)) throw new Error(`chunk file name rejected by DSH: client.${name}.js`)
    if (!Array.isArray(files) || files.length === 0) throw new Error(`chunk ${name} has no fragments`)
    for (const relative of files) {
      if (typeof relative !== 'string' || relative === '' || relative.includes('..')) {
        throw new Error(`invalid chunk fragment path: ${relative}`)
      }
      if (claimed.has(relative)) throw new Error(`fragment in two chunks: ${relative}`)
      if (!FILES.includes(relative)) throw new Error(`chunk fragment is not in the manifest: ${relative}`)
      claimed.add(relative)
    }
    chunks.set(name, files)
  }
  return { chunks, claimed }
}

function readFragments(files) {
  const out = []
  for (const relative of files) {
    const absolute = join(ROOT, relative)
    if (!existsSync(absolute)) {
      throw new Error(`missing fragment: ${relative}`)
    }
    const text = readFileSync(absolute, 'utf8').replace(/\r\n/g, '\n').trimEnd()
    if (text.trim() === '') throw new Error(`empty fragment: ${relative}`)
    out.push({ file: relative, text })
  }
  return out
}

/** Top-level declarations only: the factory shares one scope with all files. */
function topLevelNames(fragment) {
  const names = []
  const pattern = /^(?:function\s+([A-Za-z_$][\w$]*)\s*\(|var\s+([A-Za-z_$][\w$]*)|const\s+([A-Za-z_$][\w$]*)|let\s+([A-Za-z_$][\w$]*))/gm
  let match
  while ((match = pattern.exec(fragment.text)) !== null) {
    names.push(match[1] || match[2] || match[3] || match[4])
  }
  return names
}

function assertNoDuplicates(fragments) {
  const seen = new Map()
  const problems = []
  for (const fragment of fragments) {
    // Bundled vendor/scene fragments contain shader source strings whose GLSL
    // declarations look like JS declarations to the regex above; their top-level
    // surface is the single `__mp*Bundle` function.
    if (fragment.file.endsWith('.bundle.js')) continue
    for (const name of topLevelNames(fragment)) {
      if (seen.has(name)) {
        problems.push(`  ${name}: ${seen.get(name)} ↔ ${fragment.file}`)
      } else {
        seen.set(name, fragment.file)
      }
    }
  }
  if (problems.length > 0) {
    throw new Error(`duplicate top-level declarations:\n${problems.join('\n')}`)
  }
  return seen.size
}

/** `styles.bundle.js` → `{ key: 'styles', factory: '__mpStylesBundle' }`. */
function chunkKeyOf(relative) {
  const base = relative.split('/').pop().replace(/\.bundle\.js$/, '')
  return { key: base, factory: `__mp${base[0].toUpperCase()}${base.slice(1)}Bundle` }
}

/**
 * One `client.<name>.js`: wrap the untouched bundle functions in a lazy-CJS
 * registration and initialize them on materialization. A bundle that throws
 * becomes null, exactly like the entry's old top-level try/catch did.
 */
async function buildChunk(name, files) {
  const fragments = readFragments(files)
  const indent = (text) => text.replace(/^(?=.)/gm, '    ')
  const exportsList = fragments.map((fragment) => {
    const { key, factory } = chunkKeyOf(fragment.file)
    if (!fragment.text.includes(`function ${factory}(`)) {
      throw new Error(`chunk ${name}: ${fragment.file} does not define ${factory}`)
    }
    return { key, factory }
  })
  const body = fragments
    .map((fragment) => `    // ── ${fragment.file}\n${indent(fragment.text.replace(/\b(?:window|globalThis)\.((?:request|cancel)AnimationFrame)\b/g, '$1'))}`)
    .join('\n\n')
  const returned = exportsList
    .map((entry) => `      ${entry.key}: __mpChunkInit(${JSON.stringify(entry.key)}, ${entry.factory}),`)
    .join('\n')
  const source = `/**
 * dsh-music-panel — client chunk: ${name}.
 *
 * GENERATED FILE. Edit src/** instead, then run: node scripts/build-client.mjs
 * Loaded by client.js through require.async('./client.${name}.js').
 */

window.__ModuleLoader__.load({
  id: '${MODULE_ID}',
  chunk: 'client.${name}.js',
  deps: [],
  factory: function (require) {
    'use strict'
    var frameScheduler = null
    function requestAnimationFrame(cb) {
      return frameScheduler ? frameScheduler.request(cb) : window.requestAnimationFrame(cb)
    }
    function cancelAnimationFrame(id) {
      if (frameScheduler) frameScheduler.cancel(id)
      else window.cancelAnimationFrame(id)
    }

${body}

    function __mpChunkInit(label, build) {
      try {
        return build()
      } catch (error) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[dsh-music] ' + label + ' bundle unavailable:', error && error.message)
        }
        return null
      }
    }

    return {
      setFrameScheduler: function (value) { frameScheduler = value },
${returned}
    }
  },
})
`
  const minified = await transform(source, {
    minify: true,
    target: 'chrome120',
    loader: 'js',
    legalComments: 'inline',
  })
  return { file: join(ROOT, `client.${name}.js`), label: `client.${name}.js`, text: `${minified.code.trimEnd()}\n` }
}

async function build() {
  const { chunks, claimed } = readChunks()
  const fragments = readFragments(FILES.filter((relative) => !claimed.has(relative)))
  const declared = assertNoDuplicates(fragments)
  // Indent only lines that have content: `^` also matches blank lines, which
  // turned every separator into four trailing spaces and made the generated
  // artifact fail `git diff --check`.
  const indent = (text) => text.replace(/^(?=.)/gm, '    ')
  const body = fragments
    .map((fragment) => `    // ── ${fragment.file}\n${indent(fragment.text)}`)
    .join('\n\n')
  const banner = `/**
 * dsh-music-panel — Web Client half.
 *
 * GENERATED FILE. Edit src/** instead, then run: node scripts/build-client.mjs
 */

`
  // A stable id for this exact bundle: the host can re-execute a client module in a live page
  // (a plugin hot swap), and an engine left on window by an earlier evaluation must not be
  // paired with this one — they have separate prefs stores, so the new UI would sit still
  // while the old engine kept writing the old settings (A_other/docs/踩坑记录.md).
  const buildId = createHash('sha256').update(body).digest('hex').slice(0, 12)
  const output = `${banner}window.__ModuleLoader__.load({
  id: '${MODULE_ID}',
  factory: function (require) {
    'use strict'
    var APP_VERSION = ${JSON.stringify(PKG.version)}
    var CLIENT_BUILD = ${JSON.stringify(buildId)}

${body}

    var plugin = {
      name: '${MODULE_ID}',
      inject: ['slots', 'locale'],
      apply: apply,
    }
    // Non-enumerable handles for tests and debugging; the host never sees them.
    try {
      Object.defineProperty(plugin, '__internals', {
        value: {
          uiStore: uiStore,
          libraryStore: libraryStore,
          onlineStore: onlineStore,
          prefsStore: prefsStore,
          // New-version state: tests drive the check with a stubbed fetch and read the
          // store the top bar and the About card share.
          updateStore: typeof updateStore !== 'undefined' ? updateStore : null,
          checkForUpdate: typeof checkForUpdate === 'function' ? checkForUpdate : null,
          updateCheckedLabel: typeof updateCheckedLabel === 'function' ? updateCheckedLabel : null,
          overlayStore: overlayStore,
          selectionStore: selectionStore,
          player: player,
          // What a new client bundle requires of an engine that may predate it (a plugin hot swap).
          playerApiComplete: playerApiComplete,
          // The Folia audio subsystem bundle: tests can build a graph with a fake context.
          MPAudio: typeof __mpAudioBundle === 'function' ? __mpAudioBundle() : null,
          createFoliaGraph: typeof createFoliaGraph === 'function' ? createFoliaGraph : null,
          createFoliaTransport: typeof createFoliaTransport === 'function' ? createFoliaTransport : null,
          lufsFromAudioBuffer: lufsFromAudioBuffer,
          analyzeLoudnessBlob: analyzeLoudnessBlob,
          mergeLyricTranslation: mergeLyricTranslation,
          buildTranslatedLrc: buildTranslatedLrc,
          formatLrcTime: formatLrcTime,
          // Pure sidebar model, so tests can assert entries without matching
          // rendered copy (which shares words with empty-state text).
          navGroupsFor: navGroupsFor,          // Derived from UI_SOURCES; asserted so the music_control tool cannot
          // drift away from the provider list again.
          isOnlineSource: isOnlineSource,
          UI_SOURCES: UI_SOURCES,
          P3PlayerBar,
          P3Shell: typeof P3Shell === 'function' ? P3Shell : null,
          p3RouteStore: p3RouteStore,
          p3BrowseStore: typeof p3BrowseStore !== 'undefined' ? p3BrowseStore : null,
          p3SearchStore: typeof p3SearchStore !== 'undefined' ? p3SearchStore : null,
          p3CollectionNavStore: typeof p3CollectionNavStore !== 'undefined' ? p3CollectionNavStore : null,
          p3SelectBrowseTab: typeof p3SelectBrowseTab === 'function' ? p3SelectBrowseTab : null,
          p3OpenCollection: typeof p3OpenCollection === 'function' ? p3OpenCollection : null,
          p3PushCollection: typeof p3PushCollection === 'function' ? p3PushCollection : null,
          p3GoBack: typeof p3GoBack === 'function' ? p3GoBack : null,
          p3CanGoBack: typeof p3CanGoBack === 'function' ? p3CanGoBack : null,
          p3OpenSearch: typeof p3OpenSearch === 'function' ? p3OpenSearch : null,
          p3CloseSearch: typeof p3CloseSearch === 'function' ? p3CloseSearch : null,
          p3SelectSearchSource: typeof p3SelectSearchSource === 'function' ? p3SelectSearchSource : null,
          p3SearchSources: typeof p3SearchSources === 'function' ? p3SearchSources : null,
          p3SetSearchQuery: typeof p3SetSearchQuery === 'function' ? p3SetSearchQuery : null,
          p3SwitchSource: typeof p3SwitchSource === 'function' ? p3SwitchSource : null,
          p3InitNav: typeof p3InitNav === 'function' ? p3InitNav : null,
          p3SourceList: p3SourceList,
          p3Tabs: p3Tabs,
          p3CurrentTracks: p3CurrentTracks,
          P3PageSwitch: typeof P3PageSwitch === 'function' ? P3PageSwitch : null,
          QueuePanel: typeof QueuePanel === 'function' ? QueuePanel : null,
          P3Row: typeof P3Row === 'function' ? P3Row : null,
          P3PlaylistDialogHost: typeof P3PlaylistDialogHost === 'function' ? P3PlaylistDialogHost : null,
          openP3Playlist: typeof openP3Playlist === 'function' ? openP3Playlist : null,
          closeP3Playlist: typeof closeP3Playlist === 'function' ? closeP3Playlist : null,
          P3_CSS: typeof P3_CSS === 'string' ? P3_CSS : null,
          // The album entry point decides which view the user lands in; the
          // render mock cannot click a row, so the test drives it directly.
          openOnlineAlbum: openOnlineAlbum,
          // Equalizer: the panel renders in tests, and the curve maths is pure.
          AudioEffectsPanel: AudioEffectsPanel,
          // The player card renders in tests so a missing pane cannot ship silently.
          PlayerSheet: PlayerSheet,
          NowPlayingCapsule: NowPlayingCapsule,
          // The settings sheet renders so a lyric-settings row cannot ship without a result.
          SettingsSheet: typeof SettingsSheet === 'function' ? SettingsSheet : null,
          // The player page renders so its queue popover cannot silently leave the page.
          NowPlaying: typeof NowPlaying === 'function' ? NowPlaying : null,
          LyricMatchDialog: LyricMatchDialog,
          // 「加入歌单」的目标解析：来源从歌曲自身读（Folia 的做法），测试钉住这个契约。
          onlineAddTarget: typeof onlineAddTarget === 'function' ? onlineAddTarget : null,
          onlineAddPlaylists: typeof onlineAddPlaylists === 'function' ? onlineAddPlaylists : null,
          // 在线歌单页的歌曲身份：Host 行（provider+id）与客户端 track（path）要能对成同一个键，
          // 合并/去重都靠它（酷狗歌单一页被重复追加就是这里认错了键）。
          onlineSongKey: typeof onlineSongKey === 'function' ? onlineSongKey : null,
          onlineSongsUnique: typeof onlineSongsUnique === 'function' ? onlineSongsUnique : null,
          OnlineAddToPlaylistDialog: typeof OnlineAddToPlaylistDialog === 'function' ? OnlineAddToPlaylistDialog : null,
          // The match window's preset query is pure, so a test pins it to the title.
          lyricMatchSongQuery: typeof lyricMatchSongQuery === 'function' ? lyricMatchSongQuery : null,
          EqPanel: EqPanel,
          normalizeEqPrefs: normalizeEqPrefs,
          eqCurveSamples: eqCurveSamples,
          EQ_PRESETS: EQ_PRESETS,
          // Random lyric style: the per-song shuffle and slot maths are pure, so a
          // test can assert the order and boundaries without mounting a renderer.
          mpRandomStyleOrder: typeof mpRandomStyleOrder === 'function' ? mpRandomStyleOrder : null,
          mpStyleRandomPool: typeof mpStyleRandomPool === 'function' ? mpStyleRandomPool : null,
          mpResolveLyricStyle: typeof mpResolveLyricStyle === 'function' ? mpResolveLyricStyle : null,
          mpStylePickerCatalog: typeof mpStylePickerCatalog === 'function' ? mpStylePickerCatalog : null,
          mpStyleIdOf: typeof mpStyleIdOf === 'function' ? mpStyleIdOf : null,
          mpStyleLabelOf: typeof mpStyleLabelOf === 'function' ? mpStyleLabelOf : null,
          MP_RANDOM_STYLE_ID: typeof MP_RANDOM_STYLE_ID === 'string' ? MP_RANDOM_STYLE_ID : null,
          // The Folia port's boundary: tests assert the Line/Theme mapping it hands the
          // unmodified Folia renderer, and that the compiled bundle really loaded.
          foliaPendoloLines: typeof foliaPendoloLines === 'function' ? foliaPendoloLines : null,
          foliaPendoloTheme: typeof foliaPendoloTheme === 'function' ? foliaPendoloTheme : null,
          // 延迟构建的 Folia 包：这里只挂 getter，测试读取时才真正构建（见下方 defineProperty）。
          // 视觉包按需加载：getter 每次读当前值，测试先 await loadFoliaVisual()。
          get FOLIA_PENDOLO() {
            return typeof FOLIA_PENDOLO !== 'undefined' ? FOLIA_PENDOLO : null
          },
          get FOLIA_BG() {
            return typeof FOLIA_BG !== 'undefined' ? FOLIA_BG : null
          },
          // 视觉包按需加载：测试先 await loadFoliaVisual()，再读 FOLIA_* 或走渲染。
          loadFoliaVisual: typeof loadFoliaVisual === 'function' ? loadFoliaVisual : null,
          foliaVisualLoaded: typeof foliaVisualLoaded === 'function' ? foliaVisualLoaded : null,
          mpLoadChunk: typeof mpLoadChunk === 'function' ? mpLoadChunk : null,
          foliaBackgroundConfig: typeof foliaBackgroundConfig === 'function' ? foliaBackgroundConfig : null,
          // Folia's band maths (folia-audio.js): pure, so a test can feed it a wave.
          foliaAudioBandsFromWave: typeof foliaAudioBandsFromWave === 'function' ? foliaAudioBandsFromWave : null,
          // Lyric pipeline: the Folia document → renderer lines bridge, and the Folia Line
          // conversion the styles use; tests assert fields survive the two hops.
          foliaLyricLines: typeof foliaLyricLines === 'function' ? foliaLyricLines : null,
          legacyLinesToFolia: typeof legacyLinesToFolia === 'function' ? legacyLinesToFolia : null,
          mpLineStart: typeof mpLineStart === 'function' ? mpLineStart : null,
          // 输入框歌词的词间原文回填（英文空格回归）。
          composerWordChunks: typeof composerWordChunks === 'function' ? composerWordChunks : null,
          composerLyricAccent: typeof composerLyricAccent === 'function' ? composerLyricAccent : null,
          lyricActiveIndex: typeof lyricActiveIndex === 'function' ? lyricActiveIndex : null,
          foliaStyleLines: typeof foliaStyleLines === 'function' ? foliaStyleLines : null,
          foliaLineIndex: typeof foliaLineIndex === 'function' ? foliaLineIndex : null,
          lyricFilterRules: typeof lyricFilterRules === 'function' ? lyricFilterRules : null,
          readSavedLyricOffset: typeof readSavedLyricOffset === 'function' ? readSavedLyricOffset : null,
          rememberLyricOffset: typeof rememberLyricOffset === 'function' ? rememberLyricOffset : null,
          foliaPendoloLines: typeof foliaPendoloLines === 'function' ? foliaPendoloLines : null,
          foliaAudioBands: typeof foliaAudioBands === 'function' ? foliaAudioBands : null,
          // Local theme generation (folia-local-theme.js): pure build + store.
          mpRecordHeard,
          P3OnlineArtistPage,
          P3TransferAction, P3FoldersPage, P3PlaylistEditor, P3LibraryOrganizer, P3CollectionCoverDialog,
          mpChangeImages, mpBackupImagePrefs, mpRestoreImagePrefs, mpClearImages, mpImageBytes,
          mpClearVisualThemes, mpEnsureLocalTheme,
          mpBuildLocalTheme: typeof mpBuildLocalTheme === 'function' ? mpBuildLocalTheme : null,
          mpLocalMoodOf: typeof mpLocalMoodOf === 'function' ? mpLocalMoodOf : null,
          mpLocalWords: typeof mpLocalWords === 'function' ? mpLocalWords : null,
          mpGenerateLocalThemeForSong: typeof mpGenerateLocalThemeForSong === 'function' ? mpGenerateLocalThemeForSong : null,
          mpGetLocalTheme: typeof mpGetLocalTheme === 'function' ? mpGetLocalTheme : null,
          get FOLIA_STYLES() {
            return typeof FOLIA_STYLES !== 'undefined' ? FOLIA_STYLES : null
          },
          FOLIA_STYLE_META: typeof FOLIA_STYLE_META !== 'undefined' ? FOLIA_STYLE_META : null,
          // Saved word segmentation (Folia's lyricSegmentationRecord): the dialog test drives
          // the exchange end to end, and the display pass must bake what it saved.
          MPFoliaLyrics: typeof MPFoliaLyrics !== 'undefined' ? MPFoliaLyrics : null,
          LyricSegmentationDialog: LyricSegmentationDialog,
          readLyricSegmentation: typeof readLyricSegmentation === 'function' ? readLyricSegmentation : null,
          saveLyricSegmentation: typeof saveLyricSegmentation === 'function' ? saveLyricSegmentation : null,
          mpSegmentationLineCount: typeof mpSegmentationLineCount === 'function' ? mpSegmentationLineCount : null,
          mpPrepareLyrics: typeof mpPrepareLyrics === 'function' ? mpPrepareLyrics : null,
          mpLocalLyricLines: typeof mpLocalLyricLines === 'function' ? mpLocalLyricLines : null,
          mpStyleCatalog: typeof mpStyleCatalog !== 'undefined' ? mpStyleCatalog : null,
          mpStyleOf: typeof mpStyleOf !== 'undefined' ? mpStyleOf : null,
          // The component test page (settings → about): a render test mounts it to keep
          // every shared control wired.
          ComponentGallery: typeof ComponentGallery === 'function' ? ComponentGallery : null,
          SettingsSheet: typeof SettingsSheet === 'function' ? SettingsSheet : null,
          LoginDialog: typeof LoginDialog === 'function' ? LoginDialog : null,
        },
        enumerable: false,
      })

    } catch (error) {
      // Older engines without defineProperty simply skip the hook.
    }

    return plugin
  },
})
`
  const outputs = [{ file: OUT, label: 'client.js', text: output }]
  for (const [name, files] of chunks) outputs.push(await buildChunk(name, files))
  return { outputs, declared, fragments: fragments.length }
}

const result = await build()
const check = process.argv.includes('--check')

if (check) {
  const stale = result.outputs.filter((output) => {
    const current = existsSync(output.file) ? readFileSync(output.file, 'utf8') : ''
    return current !== output.text
  })
  if (stale.length > 0) {
    console.error(`${stale.map((output) => output.label).join(', ')} stale. Run: node scripts/build-client.mjs`)
    process.exit(1)
  }
  const sizes = result.outputs.map((output) => `${output.label} ${Buffer.byteLength(output.text, 'utf8')}`).join(', ')
  console.log(`client artifacts up to date (${result.fragments} fragments, ${result.declared} top-level names; ${sizes})`)
} else {
  for (const output of result.outputs) {
    writeFileSync(output.file, output.text, 'utf8')
    console.log(`${output.label} written: ${Buffer.byteLength(output.text, 'utf8')} bytes`)
  }
  console.log(`entry: ${result.fragments} fragments, ${result.declared} top-level names`)
}



