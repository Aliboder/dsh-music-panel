/**
 * DSH 的 Host 跑在 Node 中，没有 Electron BrowserWindow。为 Folia 的 sandboxHost
 * 提供独立无头浏览器，每个脚本使用新的临时会话。浏览器不能直连网络，唯一的
 * POST 交回原版 intercept，地址检查、并发限制和音频转发全部由 Folia 处理。
 */
import { existsSync } from 'fs'
import { join } from 'node:path'
import type { Browser, Page, Route } from 'playwright-core'
import { REQUEST_PATH, SANDBOX_ORIGIN } from '../../../folia/sources/lxmusic/main/sandbox/constants'

function executablePath(bundled: string) {
  const candidates = [bundled]
  if (process.platform === 'win32') {
    for (const root of [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA]) {
      if (root) candidates.push(join(root, 'Microsoft/Edge/Application/msedge.exe'), join(root, 'Google/Chrome/Application/chrome.exe'))
    }
  } else if (process.platform === 'darwin') {
    candidates.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Chromium.app/Contents/MacOS/Chromium')
  } else {
    candidates.push('/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/microsoft-edge', '/usr/bin/chromium-browser')
  }
  return candidates.find(file => existsSync(file))
}

type Interceptor = (request: Request) => Promise<Response>

export function createLxWindows() {
  let intercept: Interceptor | undefined
  let proxy: string | undefined
  let disposed = false
  const windows = new Set<ReturnType<typeof hidden>>()
  const closing = new Set<Promise<void>>()
  const session = {
    intercept(protocol: string, serve: Interceptor) { if (protocol === 'https') intercept = serve },
    refusePermissions() { /* 定位、通知等权限由无头上下文默认拒绝，禁用所有权限提示。 */ },
    async setProxy(config: { proxyRules: string }) { proxy = config.proxyRules },
  }

  function hidden() {
    let browser: Browser | undefined
    let opening: Promise<Page> | undefined
    let destroyed = false
    let firstNavigation = true

    async function routeRequest(route: Route) {
      const request = route.request()
      const url = request.url()
      const initial = firstNavigation && request.isNavigationRequest() && url === SANDBOX_ORIGIN + '/' && request.method() === 'GET'
      const rpc = !request.isNavigationRequest() && url === SANDBOX_ORIGIN + REQUEST_PATH && request.method() === 'POST'
      if (!intercept || destroyed || (!initial && !rpc)) return route.abort()
      firstNavigation = false
      const body = rpc ? request.postDataBuffer() : null
      if (body && body.length > 4 * 1024 * 1024) return route.abort()
      const answer = await intercept(new Request(url, { method: request.method(), body }))
      if (!destroyed) await route.fulfill({
        status: answer.status, headers: Object.fromEntries(answer.headers), body: Buffer.from(await answer.arrayBuffer()),
      })
    }

    async function open() {
      const { chromium } = await import('playwright-core')
      const executable = executablePath(chromium.executablePath())
      if (!executable || !proxy || !intercept || disposed || destroyed) throw new Error('LX_BROWSER_UNAVAILABLE')
      browser = await chromium.launch({
        executablePath: executable, headless: true, chromiumSandbox: true, timeout: 15000,
        handleSIGINT: false, handleSIGTERM: false, handleSIGHUP: false,
        args: ['--proxy-server=' + proxy, '--proxy-bypass-list=<-loopback>', '--host-resolver-rules=MAP * ~NOTFOUND',
          '--force-webrtc-ip-handling-policy=disable_non_proxied_udp', '--disable-quic', '--deny-permission-prompts',
          '--mute-audio', '--disable-notifications', '--js-flags=--max-old-space-size=128'],
      })
      if (destroyed || disposed) throw new Error('LX window closed')
      browser.on('disconnected', () => win.destroy())
      const context = await browser.newContext({ acceptDownloads: false, serviceWorkers: 'block', permissions: [] })
      await context.route('**/*', route => routeRequest(route).catch(() => route.abort().catch(() => {})))
      await context.routeWebSocket('**/*', socket => socket.close())
      const page = await context.newPage()
      context.on('page', popup => { if (popup !== page) void popup.close().catch(() => {}) })
      page.on('crash', () => win.destroy())
      page.on('framenavigated', frame => {
        if (frame === page.mainFrame() && frame.url() !== SANDBOX_ORIGIN + '/') win.destroy()
      })
      await page.addInitScript(() => {
        for (const key of ['open', 'RTCPeerConnection', 'webkitRTCPeerConnection', 'WebTransport']) {
          Object.defineProperty(globalThis, key, { value: undefined, configurable: false, writable: false })
        }
      })
      await page.goto(SANDBOX_ORIGIN + '/', { waitUntil: 'domcontentloaded', timeout: 8000 })
      return page
    }

    const win = {
      isDestroyed: () => destroyed,
      destroy() {
        if (destroyed) return
        destroyed = true
        windows.delete(win)
        const close = async () => { if (!browser) await opening?.catch(() => {}); await browser?.close() }
        const done = close().catch(() => {}).finally(() => closing.delete(done))
        closing.add(done)
      },
      async loadURL() { opening = open(); await opening },
      webContents: {
        // 这些策略在 launch / newContext 和 route 处无条件生效，无法被脚本放宽。
        setWindowOpenHandler() {}, on() {}, setWebRTCIPHandlingPolicy() {}, setAudioMuted() {},
        session: { on() {} },
        async executeJavaScript(code: string) {
          const page = await opening
          if (!page || destroyed) throw new Error('LX window closed')
          // 轻量音源在脚本内部还有独立的 3 秒定时器。只通过它公开的宿主配置延长等待，
          // 不改脚本原文、候选接口、媒体校验或 Folia 的总时限。每个脚本使用独立页面。
          if (code.startsWith('globalThis.__lxHost.load(') && code.includes('__QINGLIU_CONFIG__')) {
            await page.evaluate(() => {
              Object.assign(globalThis, { __QINGLIU_CONFIG__: { requestTimeoutMs: 8000, totalTimeoutMs: 12000 } })
            })
          }
          return page.evaluate(code)
        },
      },
    }
    windows.add(win)
    return win
  }

  return {
    session: () => session,
    hidden,
    mainWindowPresent: () => !disposed,
    onMainWindowChanged() { /* Host 销毁和停用音源统一走 dispose。 */ },
    async dispose() {
      disposed = true
      for (const win of windows) win.destroy()
      await Promise.all(closing)
    },
  }
}
