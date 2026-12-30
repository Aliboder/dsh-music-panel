// 在真实 Chromium 里运行提交进仓的客户端与按需分包，使用合成的时间轴和封面。
// 运行 npm run test:visualizers；可用 DSH_CHROME_PATH 指定 Chromium 或用参数筛选样式。
import { checkSheetStress, checkPanelControls, checkStageImages, checkColdStarts, checkSwitches } from './visualizer-checks.mjs'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { resolve } from 'node:path'
import { buildSync } from 'esbuild'
import { chromium } from 'playwright-core'
import { handleAssetRoutes } from '../src/host/http/routes/assets.js'
import { listenForFetch } from '../test/helpers.mjs'

const executablePath = [process.env.DSH_CHROME_PATH, chromium.executablePath(),
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(file => file && existsSync(file))
assert.ok(executablePath, '请用 DSH_CHROME_PATH 指定浏览器')
const runtime = buildSync({
  stdin: { contents: `window.React = require('react')
    window.jsxRuntime = require('react/jsx-runtime')
    window.ReactDOM = require('react-dom')
    window.createRoot = require('react-dom/client').createRoot`,
    // 用独立目录中的 react 和 react-dom 复测旧宿主，保持项目的默认版本不变。
    resolveDir: resolve(process.env.DSH_REACT_ROOT || '.') },
  bundle: true, write: false, define: { 'process.env.NODE_ENV': '"production"' },
}).outputFiles[0].text
const server = createServer(async (req, res) => {
  const pathname = req.url.split('?')[0].replace(/^\/music/, '')
  if (pathname.startsWith('/assets/') && await handleAssetRoutes(req, res, { method: req.method, pathname })) return
  if (/^\/client\.(visual|backgrounds|pendolo|studio)\.js$/.test(pathname)) {
    res.writeHead(200, { 'content-type': 'text/javascript' })
    res.end(readFileSync(pathname.slice(1)))
    return
  }
  if (pathname === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    res.end('<!doctype html><html lang="zh-CN"><body><div id="stage" style="position:fixed;inset:0"></div></body></html>')
    return
  }
  res.writeHead(200, { 'content-type': 'application/json' })
  res.end('{}')
})
const browser = await chromium.launch({ executablePath, headless: true, args: [
  '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-background-timer-throttling',
] })
try {
  const base = 'http://127.0.0.1:' + await listenForFetch(server) + '/'
  const cold = process.argv.includes('--cold')
  const stress = process.argv.includes('--stress')
  const sheetStress = process.argv.includes('--sheet-stress')
  const lyricMatch = process.argv.includes('--lyric-match')
  const ambient = process.argv.includes('--ambient')
  const sources = process.argv.includes('--sources')
  const windows = process.argv.includes('--windows')
  const shellOnly = cold || ambient || lyricMatch || sources || windows || process.argv.includes('--studio')
  const context = await browser.newContext({ viewport: cold ? { width: 720, height: 480 } : { width: 1000, height: 650 }, deviceScaleFactor: stress ? 1.5 : 1, locale: 'zh-CN' })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(String(error.stack).slice(0, 430)))
  page.on('console', message => {
    if (/Folia style failed|Error:|is not (a function|defined)/.test(message.text())) errors.push(message.text().slice(0, 400))
  })
  await page.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort())
  const primary = page
  async function setup(saved, page = primary) {
    await page.goto(base)
    await page.addScriptTag({ content: runtime })
    if (sheetStress) await page.evaluate(() => {
      const create = React.createElement
      React.createElement = function (type, props, ...children) {
        if (window.sheetCounts && type === window.panel.PlayerSheet) sheetCounts.sheet++
        if (window.sheetCounts && props?.className === 'mp-cap-seek') sheetCounts.seek++
        return create(type, props, ...children)
      }
    })
    await page.evaluate(({ saved, reset }) => {
      window.defs = {}
      window.__ModuleLoader__ = { load(d) { defs[d.chunk || d.id] = d } }
      window.rq = function (name) {
        if (name === 'react') return React
        if (name === 'react-dom') return ReactDOM
        if (name === 'react/jsx-runtime') return jsxRuntime
        if (name === '@deepseek-ai/dsh-client-store') return {
          createSnapshotStore: init => ({ subscribe: () => () => {}, getSnapshot: () => init, get: () => init, set() {} }),
        }
        const key = name.replace(/^\.\//, '')
        if (defs[key]) return defs[key].factory(rq)
        throw new Error(name)
      }
      if (reset) localStorage.clear()
      if (saved) localStorage.setItem('music.prefs.v2', JSON.stringify({ lyricStyle: saved }))
      window.usedFallback = false
      new MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) {
          if (node.matches?.('.mp-np-lyrics-inner') || node.querySelector?.('.mp-np-lyrics-inner')) window.usedFallback = true
        }
      }).observe(document.getElementById('stage'), { subtree:true, childList:true })
      window.chunks = []
      rq.async = async name => {
        const key = name.replace(/^\.\//, '')
        if (!defs[key]) {
          chunks.push(key)
          await new Promise(resolve => setTimeout(resolve, 110))
          if (window.failOnce === key) {
            window.failOnce = ''
            throw new Error('模拟分包失败')
          }
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = '/' + key
            script.onload = resolve
            script.onerror = reject
            document.head.appendChild(script)
          })
        }
        return rq(name)
      }
    }, { saved, reset: page === primary })
    if (process.env.DSH_STUDIO_UI_ROOT) {
      // 可选。指定已解包的 @deepseek-ai 目录，按 DSH 加载顺序验证真实主题和原语。
      for (const name of ['theme', 'primitives']) {
        const id = '@deepseek-ai/dsh-client-ui-' + name
        await page.addScriptTag({ path: process.env.DSH_STUDIO_UI_ROOT + '/dsh-client-ui-' + name + '/lib/client.js' })
        await page.evaluate(key => {
          document.body.toggleAttribute('data-ds-dark-theme', true)
          const sheets = defs[key].meta().stylesheets
          const style = document.createElement('style')
          style.textContent = Object.values(sheets).map(s => s.text({ asset: () => 'data:,' })).join('\n')
          document.head.appendChild(style)
          if (key.endsWith('primitives')) {
            // 宿主启动时把 ICON_SYMBOLS 注册在文档里，按钮中的 <use> 依赖它。
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            svg.style.display = 'none'
            for (const [id, source] of Object.entries(rq(key).ICON_SYMBOLS)) {
              const icon = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement
              const symbol = document.createElementNS(svg.namespaceURI, 'symbol')
              for (const attr of icon.attributes) symbol.setAttribute(attr.name, attr.value)
              symbol.id = id
              symbol.append(...icon.children)
              svg.appendChild(symbol)
            }
            document.body.appendChild(svg)
          }
        }, id)
      }
    }
    for (const path of saved ? ['client.js'] : ['client.visual.js', 'client.backgrounds.js', 'client.pendolo.js', 'client.js']) await page.addScriptTag({ path })
    return page.evaluate(async ({ cold, images, controls }) => {
      if (images) localStorage.setItem('music.prefs.v2', JSON.stringify({ monetPortraitImage: { name: 'old', url: document.createElement('canvas').toDataURL() } }))
      const plugin = defs['dsh-music-panel'].factory(rq)
      window.musicSlots = new Map()
      const disposers = []
      window.disposeTestMusic = () => { for (const dispose of disposers.splice(0).reverse()) dispose() }
      plugin.apply({ effect(fn) {
        const dispose = fn()
        if (typeof dispose === 'function') disposers.push(dispose)
        return dispose
      }, slots: {
        inject(n, fn) { fn(); return () => {} },
        register({ id }, component) { musicSlots.set(id, component); return () => musicSlots.delete(id) },
      } })
      const api = window.panel = plugin.__internals
      if (!cold) {
        await api.loadFoliaVisual()
        for (const bundle of [api.FOLIA_STYLES, api.FOLIA_PENDOLO]) {
          await bundle.loadLucideIcons(['Moon', 'Music', 'Sparkles'])
          if (!bundle.resolveLucideIcon('Music')) throw new Error('主题图标未加载')
        }
      }
      const root = createRoot(document.getElementById('stage'))
      if (controls) {
        window.controlRoot = root
        return api.FOLIA_STYLE_META.map(item => item.id).concat('pendolo')
      }
      const cover = document.createElement('canvas')
      const ctx = cover.getContext('2d')
      ctx.fillStyle = 'teal'
      ctx.fillRect(0, 0, 300, 150)
      const coverUrl = cover.toDataURL()
      const lines = Array.from({ length: 16 }, (_, i) => ({
        text: '测试画面 ' + (i + 1), translation: 'Line ' + (i + 1), romanization: 'Ce shi ' + (i + 1),
        time: i * 3, end: i * 3 + 2.9,
      }))
      const prefs = { ...api.prefsStore.get(), bgMode: 'common' }
      const start = performance.now()
      api.player.getPlaybackTime = () => ({ currentTime: 4 + ((performance.now() - start) / 1000) % 38 })
      api.player.getTime = api.player.getPlaybackTime
      const snapshot = api.player.getSnapshot()
      api.player.getSnapshot = () => ({ ...snapshot, playing: true })
      window.hideStage = () => root.render(null)
      window.show = (mode, options = {}, extra = {}) => root.render(api.mpStyleOf(mode).render({
        lines, prefs: { ...prefs, ...options }, title: '样式回归', artist: 'Test', seed: 'sample', trackPath: 'test/sample', coverUrl,
        now: api.player.getPlaybackTime().currentTime, duration: 48, chromeVisible: true, ...extra,
      }))
      return api.FOLIA_STYLE_META.map(item => item.id).concat('pendolo')
    }, { cold: shellOnly, controls: sources || ambient || lyricMatch || process.argv.includes('--studio') || sheetStress || process.argv.includes('--controls') || process.argv.includes('--pages'), images: !cold && process.argv.includes('--images') })
  }
  const modes = await setup(shellOnly ? 'classic' : null)
  console.log('舞台测试使用 React', await page.evaluate(() => React.version))
  assert.equal(modes.length, 20)
  const selected = process.argv.slice(2).filter(value => !value.startsWith('--'))
  if (windows) {
    const newWindow = async (lease = false) => {
      const peer = await page.context().newPage()
      if (lease) await peer.addInitScript(() => Object.defineProperty(navigator, 'locks', { value: undefined }))
      peer.on('pageerror', error => errors.push(error.message))
      await peer.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort())
      await setup('classic', peer)
      return peer
    }
    const role = (tab, expected) => tab.waitForFunction(value => panel.player.isLeader() === value, expected, { timeout: 3000 })
    const locks = () => page.evaluate(async () => {
      const { held, pending } = await navigator.locks.query()
      const playerLocks = rows => rows.filter(row => row.name === 'dsh-music-panel.player').length
      return [playerLocks(held), playerLocks(pending)]
    })
    await role(page, true)
    const second = await newWindow()
    await role(second, false)
    assert.deepEqual(await locks(), [1, 1])
    await page.evaluate(() => disposeTestMusic())
    await role(second, true)
    assert.deepEqual(await locks(), [1, 0])
    const third = await newWindow()
    await role(third, false)
    await second.close()
    await role(third, true)
    const fourth = await newWindow()
    await role(fourth, false)
    await fourth.evaluate(() => disposeTestMusic())
    await third.evaluate(() => disposeTestMusic())
    await page.waitForFunction(async () => {
      const { held, pending } = await navigator.locks.query()
      return !held.concat(pending).some(row => row.name === 'dsh-music-panel.player')
    }, null, { timeout: 3000 })
    assert.equal(await fourth.evaluate(() => panel.player.isLeader()), false)
    const a = await newWindow(true)
    const b = await newWindow(true)
    await role(a, true)
    await role(b, false)
    await a.evaluate(() => dispatchEvent(new Event('pagehide')))
    await role(a, false)
    await role(b, true)
    await a.evaluate(() => dispatchEvent(new Event('pageshow')))
    await role(a, false)
    await b.evaluate(() => disposeTestMusic())
    await role(a, true)
    await a.evaluate(() => disposeTestMusic())
    assert.equal(await page.evaluate(() => localStorage.getItem('dsh-music-panel.player.leader')), null)
    assert.deepEqual(errors, [])
    console.log('同源多窗口播放权、插件卸载交接、关闭交接、排队撤销和无 Web Locks 租约交接通过')
  } else if (sources) {
    const { checkSources } = await import('./source-menu-checks.mjs')
    await checkSources(page)
    assert.deepEqual(errors, [])
  } else if (ambient) {
    const { checkAmbient } = await import('./ambient-lyrics-checks.mjs')
    await checkAmbient(page)
    assert.deepEqual(errors, [])
  } else if (lyricMatch) {
    const { checkLyricMatch } = await import('./lyric-match-checks.mjs')
    await checkLyricMatch(page)
    assert.deepEqual(errors, [])
  } else if (process.argv.includes('--studio')) {
    const { checkStudio } = await import('./studio-checks.mjs')
    await checkStudio(page)
    assert.deepEqual(errors, [])
  } else if (process.argv.includes('--pages')) {
    const { checkPages } = await import('./browse-checks.mjs')
    await checkPages(page)
    assert.deepEqual(errors, [])
  } else if (sheetStress) {
    await checkSheetStress(page, selected.length ? selected : ['classic','nebbia','monet'])
    assert.deepEqual(errors, [])
  } else if (process.argv.includes('--controls')) {
    await checkPanelControls(page)
    // 云盘第二页刻意返回一次 503，必须且只能有一次 Folia 自动重试。
    assert.deepEqual(errors.map(message => message.split('\n')[0]), [
      'Collection sync page at offset 2 failed, retrying (1/3) Error: HTTP 503',
    ])
  } else if (cold) await checkColdStarts(page, setup, selected.length ? selected : modes, errors)
  else if (stress) await checkSwitches(page, errors)
  else for (const mode of selected.length ? selected : modes) {
    await page.evaluate(mode => show(mode), mode)
    const layer = page.locator('[data-visualizer-style="' + mode + '"]:not([inert])')
    try {
      await layer.waitFor({ state: 'visible', timeout: 24000 })
      await page.waitForFunction(() => document.querySelectorAll('[data-visualizer-style]').length === 1, null, { timeout: 24000 })
      await page.waitForTimeout(320)
      const result = await layer.evaluate(el => ({
        background: [...document.querySelectorAll('[data-visualizer-background]:not([inert])')].map(x => x.dataset.visualizerBackground),
        canvases: [...el.querySelectorAll('canvas')].filter(c => c.width && c.height).length,
        text: el.innerText.trim().length,
        width: el.clientWidth,
      }))
      console.log(mode, JSON.stringify(result))
      assert.ok(result.width > 0 && (result.canvases || result.text || await layer.locator('img,svg').count()), mode + ' 空舞台')
      assert.equal(result.background.length, ['tune', 'metaphor', 'machi', 'still', 'nebbia', 'miro'].includes(mode) ? 0 : 1, mode + ' 背景数量')
      if (mode === 'diorama') {
        // 字幕和空画布都可能早于 3D 场景出现。确认实际绘制，切换抗锯齿后检查新画布。
        const canvas = layer.locator('canvas').first()
        for (const scale of [1, 0.5]) {
          if (scale !== 1) {
            await page.evaluate(() => show('diorama', {
              dioramaTuning: { cameraSpeed: 1.25, showParticles: false },
              lyricStyleQuality: { diorama: { antialias: 'off', scale: 0.5 } },
            }))
            await page.waitForFunction(() => {
              const el = document.querySelector('[data-visualizer-style=diorama] canvas')
              return el?.width > 0 && el.width === Math.floor(el.clientWidth / 2)
            })
          }
          await canvas.evaluate(el => new Promise((resolve, reject) => {
            const gl = el.getContext('webgl2')
            const cleanup = () => {
              clearTimeout(timer)
              delete gl.drawElements
              delete gl.drawArrays
            }
            const timer = setTimeout(() => { cleanup(); reject(Error('镜台没有绘制 3D 场景')) }, 12000)
            for (const method of ['drawElements', 'drawArrays']) {
              const draw = gl[method]
              gl[method] = function (...args) {
                draw.apply(this, args)
                if (!gl.isContextLost()) { cleanup(); resolve() }
              }
            }
          }))
        }
        console.log('镜台初次绘制和调整画质后重建画布通过')
      }
      if (mode === 'pendolo') {
        await page.evaluate(() => {
          window.faceDrawn = false
          window.showFace = enabled => show('pendolo', {
            pendoloTuning: { ...panel.prefsStore.get().pendoloTuning,
              showGearDecor: 'none', showCenterGradient: false, showCoverOnWatchFace: enabled },
          })
          const hooks = []
          for (const [proto, method] of [[CanvasRenderingContext2D.prototype, 'drawImage'],
            [WebGLRenderingContext.prototype, 'texImage2D'], [WebGL2RenderingContext.prototype, 'texImage2D']]) {
            const draw = proto[method]
            proto[method] = function (...args) {
              const result = draw.apply(this, args)
              if (this.canvas.closest?.('[data-visualizer-style="pendolo"]') &&
                  args.some(arg => arg instanceof HTMLImageElement && arg.src.startsWith('data:image/png'))) window.faceDrawn = true
              return result
            }
            hooks.push(() => { proto[method] = draw })
          }
          window.restoreCanvas = () => hooks.forEach(undo => undo())
          showFace(true)
        })
        await page.waitForFunction(() => window.faceDrawn, null, { timeout: 12000 })
        await page.evaluate(() => { restoreCanvas(); showFace(false) })
        await layer.locator('canvas').first().waitFor({ state: 'detached', timeout: 6000 })
        console.log('时计表盘封面实际绘制与关闭通过')
      }
      if (mode === 'fume') {
        const shapes = page.locator('[data-visualizer-background="common"] .geometric-drift').first()
        for (const disabled of [false, true, false]) {
          await page.evaluate(disableGeometricBackground => show('fume', {
            fumeTuning: { ...panel.prefsStore.get().fumeTuning, disableGeometricBackground },
          }), disabled)
          await shapes.waitFor({ state: disabled ? 'detached' : 'attached', timeout: 6000 })
        }
        console.log('浮名公共背景几何图形开关通过')
      }
      if (mode === 'miro') {
        if (process.argv.includes('--miro-thumb')) {
          await page.evaluate(() => {
            const lines = Array.from({ length: 16 }, (_, i) => ({
              text: '雪落无声', translation: 'Silent snow', time: i * 3, end: i * 3 + 2.9,
            }))
            show('miro', {}, { lines, title: '米偌', artist: 'Miro' })
          })
        }
        await page.waitForTimeout(850)
        const paper = layer.locator('canvas').last()
        assert.ok(await paper.evaluate(canvas => canvas.getContext('2d').getImageData(0, 0, 1, 1).data[3] > 0), '米偌纸面没有画出')
        if (process.argv.includes('--miro-thumb')) {
          const url = await paper.evaluate(canvas => canvas.toDataURL('image/webp', 0.89))
          writeFileSync('src/host/assets/lyric-style-thumbs/miro.webp', Buffer.from(url.split(',')[1], 'base64'))
        }
        await page.evaluate(() => show('miro', { miroTuning: { ...panel.prefsStore.get().miroTuning, snowNight: true, swapTranslation: true } }))
        await layer.locator('canvas').nth(1).waitFor({ state: 'visible', timeout: 12000 })
        await page.evaluate(() => show('miro', { miroTuning: { ...panel.prefsStore.get().miroTuning, transparent: true } }))
        await page.locator('[data-visualizer-background="common"]').waitFor({ state: 'attached', timeout: 12000 })
      }
      if (mode === 'nebbia') {
        await page.evaluate(() => show('nebbia', { nebbiaTuning: { ...panel.prefsStore.get().nebbiaTuning, behind: 'snowNight', glass: 'snow', directWrite: true } }))
        await page.waitForTimeout(1100)
        assert.ok(await layer.locator('canvas').count())
        assert.equal(await page.locator('[data-visualizer-background]:not([inert])').count(), 0)
        await page.evaluate(() => show('nebbia', { nebbiaTuning: { ...panel.prefsStore.get().nebbiaTuning, behind: 'backdrop' } }))
        await page.locator('[data-visualizer-background="common"]').waitFor({ state: 'attached', timeout: 12000 })
      }
      if (mode === 'machi') {
        const subtitle = layer.locator('.space-y-2[style*="bottom"]').first()
        await subtitle.waitFor({ state: 'attached', timeout: 12000 })
        const bottom = () => subtitle.evaluate(el => Math.round(parseFloat(getComputedStyle(el).bottom)))
        assert.equal(await bottom(), 96)
        await page.evaluate(() => show('machi', { subtitleContentMode: 'both', lyricColorMode: 'light', lyricFontStyle: 'serif' }, { chromeVisible: false }))
        await page.waitForFunction(() => {
          const el = document.querySelector('.space-y-2[style*="bottom"]')
          return el && Math.round(parseFloat(getComputedStyle(el).bottom)) === 32 && el.textContent.includes('Ce shi')
        }, null, { timeout: 12500 })
        assert.equal(await bottom(), 32)
      }
      if (mode === 'monet') {
        const hanger = layer.locator('[aria-pressed]').first()
        await hanger.click({ timeout: 4000 })
        await hanger.press('ArrowLeft')
        await hanger.press('Enter')
        await page.waitForFunction(() => window.panel.prefsStore.get().monetTuning.portraitOffsetX === -5, null, { timeout: 4000 })
        console.log('莫奈封面位置保存通过')
        await page.evaluate(() => {
          const original = panel.player.getVisualizerHandoff
          window.endBlend = () => { panel.player.getVisualizerHandoff = original }
          window.blend = { path: 'test/sample', currentTime: 36, progress: 0.15 }
          panel.player.getVisualizerHandoff = () => blend
          show('monet', {}, { seed: 'next', trackPath: 'test/next', title: '交接新曲' })
        })
        await page.waitForTimeout(450)
        await layer.getByText('样式回归', { exact: true }).first().waitFor({ state: 'attached', timeout: 5000 })
        await page.evaluate(() => { blend.progress = 0.85 })
        await layer.getByText('交接新曲', { exact: true }).first().waitFor({ state: 'attached', timeout: 5000 })
        await page.evaluate(() => endBlend())
        console.log('莫奈交叉淡入中途切换标题通过')
      }
      if (mode === 'machi') {
        await page.evaluate(() => window.panel.FOLIA_STYLES.openMachiCameraBar())
        const camera = layer.getByRole('region')
        await camera.waitFor({ state: 'visible', timeout: 12000 })
        assert.equal(await camera.locator('input[type="range"]').count(), 5)
        const input = camera.locator('input[type=range]').first()
        await input.press('ArrowRight')
        await page.waitForFunction(() => window.panel.prefsStore.get().machiTuning.camera === 'custom', null, { timeout: 6000 })
        await input.press('Escape')
        await camera.waitFor({ state: 'hidden', timeout: 4000 })
        console.log('町景打开、调参、保存和收起通过')
        // 常规视口已验证场景与相机。SwiftShader 下用小视口驱动足够多的真实帧以检验轻量估拍。
        const viewport = page.viewportSize()
        await page.setViewportSize({ width: 360, height: 240 })
        await page.evaluate(() => {
          // 只模拟分析器的输入，无需声音、真实曲库或模型。按渲染帧推进，软渲染掉帧也可复验。
          const player = panel.player
          const original = { getActiveAudio: player.getActiveAudio, getWave: player.getWave }
          window.restoreDeck = () => Object.assign(player, original)
          const deck = { currentTime: 0, paused: false }
          player.getActiveAudio = () => deck
          player.getWave = () => {
            const frame = Math.round(deck.currentTime * 10) + 1
            deck.currentTime = frame / 10
            return new Uint8Array(512).fill(frame % 5 === 2 ? 220 : 0)
          }
          const tuning = panel.prefsStore.get().machiTuning
          const quality = { ...tuning.quality, renderScale: 0.5, shadows: 'off', reflections: 'off', glow: false, antialias: 'off' }
          show('machi', { machiTuning: { ...tuning, quality }, lyricBeatEnabled: true, lyricBeatStrength: 0.65 })
        })
        await page.waitForFunction(() => {
          const fx = panel.FOLIA_STYLES.beatFx
          return fx.getBeatEffectStrength('machi.neonPulse') === 0.65 && fx.getBeatFxLastBeat()
        }, null, { timeout: 60000 })
        await page.setViewportSize(viewport)
        await page.evaluate(() => { restoreDeck(); show('machi') })
        await page.waitForFunction(() => !panel.FOLIA_STYLES.beatFx.isBeatFxReady(), null, { timeout: 5000 })
        console.log('町景实时节拍触发与关闭通过')
      }
      assert.deepEqual(errors, [])
    } catch (error) {
      console.error(mode, await page.evaluate(() => [...document.querySelectorAll('[data-visualizer-style]')].map(x => x.outerHTML.slice(0, 150))),errors.slice(0, 3), await page.locator('#stage').innerText().catch(() => ''))
      throw error
    }
  }
  if (process.argv.includes('--images')) await checkStageImages(page)
  if (!process.argv.includes('--controls') && !process.argv.includes('--pages') && !process.argv.includes('--studio')) console.log('歌词舞台渲染通过')
} finally {
  await browser.close()
  server.closeAllConnections()
  server.close()
}
