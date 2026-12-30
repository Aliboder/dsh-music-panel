// node scripts/test-visualizers.mjs --sources。仅使用合成的来源、账号与资料库。
import assert from 'node:assert/strict'
import { mountLibrary } from './browse-checks.mjs'

export async function checkSources(page) {
  page.setDefaultTimeout(4000)
  await mountLibrary(page)
  const trigger = page.locator('.mpv3-source-btn')
  const menu = page.locator('.mpv3-source-menu, .mpv3-source-wrap .mpv3-menu')
  const row = label => menu.getByRole('menuitem').filter({ hasText: label })
  const shot = async name => {
    if (!process.env.DSH_SOURCE_SHOTS) return
    await page.waitForTimeout(240)
    await page.screenshot({ path: process.env.DSH_SOURCE_SHOTS + '/' + name + '.png' })
    if (name === 'sources-account') await page.screenshot({
      path: process.env.DSH_SOURCE_SHOTS + '/音源菜单预览.png', clip: { x: 0, y: 0, width: 534, height: 548 },
    })
  }
  await page.evaluate(() => {
    browse(['netease', 'playlists'])
    panel.p3BrowseStore.set({ source: 'netease', tab: 'playlists' })
    const connected = id => ({ id, configured: true, loggedIn: true, status: 'authenticated', capabilities: { userPlaylists: true, loginQr: true } })
    const server = id => ({ id, loggedIn: false, configured: false, status: 'anonymous', capabilities: { loginPassword: true } })
    window.demoProviders = {
      netease: { ...connected('netease'), nickname: '夏日来信' },
      qq: connected('qq'), kugouLite: connected('kugouLite'),
      navidrome: server('navidrome'), fnmusic: server('fnmusic'),
      bodian: connected('bodian'), qishui: { ...connected('qishui'), loggedIn: false, status: 'anonymous' },
      lxmusic: { id: 'lxmusic', configured: true, platform: 'kw', platforms: ['kw', 'kg', 'tx'] },
    }
    panel.onlineStore.set({ providers: demoProviders, providersPhase: 'ready' })
    const original = window.fetch
    window.logoutRequests = []
    window.lxRequests = []
    window.fetch = async (url, init) => {
      const path = new URL(url, location.href).pathname
      if (path === '/music/online/logout') logoutRequests.push(JSON.parse(init.body).provider)
      if (path === '/music/online/lxmusic') {
        const action = JSON.parse(init.body)
        if (action.action === 'setPlatform') lxRequests.push(action.value)
        return Response.json({ ok: true, enabled: true, platform: action.value })
      }
      if (path === '/music/online/providers') return Response.json({ ok: true, providers: await (window.providerReply || demoProviders) })
      return original(url, init)
    }
  })
  const open = async () => {
    await trigger.click()
    await menu.waitFor()
  }
  const close = async () => {
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'detached' })
  }
  const switchSource = async (label, id) => {
    await row(label).first().click()
    await menu.waitFor({ state: 'detached' })
    await page.waitForFunction(id => panel.p3RouteStore.get().source === id, id)
    await open()
  }
  const host = !!process.env.DSH_STUDIO_UI_ROOT
  const showAccount = async () => {
    if (host) await row('账号管理').hover()
    await page.getByRole('menuitem', { name: '退出登录' }).waitFor()
  }
  await open()
  await shot('sources-dark')
  assert.equal(await row('网易云').count(), 1)
  assert.equal(await row('管理在线来源').count(), 1)
  assert.equal(await menu.locator('.mpv3-source-row.is-current').count(), 1)
  assert.match(await menu.locator('.is-current').innerText(), /网易云.*已登录/s)
  if (host) assert.equal(await row('退出登录').count(), 0)
  await showAccount()
  await shot('sources-account')
  await page.getByRole('menuitem', { name: '退出登录' }).click()
  await page.getByText('退出网易云登录？').waitFor()
  await page.getByRole('button', { name: '取消', exact: true }).click()
  assert.deepEqual(await page.evaluate(() => logoutRequests), [])
  const checkLogin = async provider => {
    await page.waitForFunction(id => {
      const top = panel.overlayStore.get().layers.at(-1)
      return top?.kind === 'login' && top.props.provider === id
    }, provider)
    await page.evaluate(() => settingsTab(null))
    await open()
  }
  await open()
  await showAccount()
  await page.getByRole('menuitem', { name: '重新登录', exact: true }).click()
  await checkLogin('netease')
  await close()
  await open()
  await page.keyboard.press('Home')
  await page.keyboard.press('ArrowDown')
  assert.match(await page.evaluate(() => document.activeElement.innerText), /网易云/)
  await close()
  assert.equal(await trigger.evaluate(el => el === document.activeElement), true)
  await page.evaluate(() => document.body.removeAttribute('data-ds-dark-theme'))
  await open()
  await switchSource('本地音乐', 'local')
  await shot('sources-light')
  assert.equal(await row('账号管理').count(), 0)
  await switchSource('汽水音乐', 'qishui')
  assert.equal(await row('登录汽水音乐').count(), 1)
  await shot('sources-guest')
  await row('登录汽水音乐').click()
  await checkLogin('qishui')
  for (const [id, label] of [['fnmusic', '飞牛音乐'], ['navidrome', 'Navidrome']]) {
    await switchSource(label, id)
    await row('配置 ' + label).click()
    await page.locator('[data-setting="provider:' + id + '"] input[type=url]').waitFor()
    assert.equal(await page.locator('.mp-online-card input[type=url]').count(), 1)
    await page.evaluate(() => settingsTab(null))
    await open()
  }
  await switchSource('洛雪音源', 'lxmusic')
  if (host) await row('搜索平台').click()
  await page.getByRole('menuitem', { name: '酷狗', exact: true }).click()
  await page.waitForFunction(() => lxRequests.includes('kg'))
  await open()
  await switchSource('网易云', 'netease')
  await page.setViewportSize({ width: 400, height: 366 })
  await page.evaluate(() => {
    document.body.setAttribute('data-ds-dark-theme', '')
    panel.onlineStore.set({ providers: { ...demoProviders, netease: { ...demoProviders.netease, nickname: '很长的名字'.repeat(12) } } })
  })
  // 等待宿主锚点定位和 ResizeObserver 消费窗口大小变化。
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  await shot('sources-narrow')
  const bounds = await menu.boundingBox()
  assert.ok(bounds.x >= 0 && bounds.y >= 0 && bounds.x + bounds.width <= 400 && bounds.y + bounds.height <= 366, JSON.stringify(bounds))
  if (host) assert.equal(await row('账号管理').locator('.mpv3-source-title').evaluate(el => el.scrollWidth > el.clientWidth), true)
  // 打开设置会刷新来源。先留住这次响应，避免它在检查占位项前把列表切回 ready。
  await page.evaluate(() => {
    window.providerReply = new Promise(resolve => { window.finishProviders = () => resolve(demoProviders) })
  })
  await row('管理在线来源').click()
  await page.waitForFunction(() => panel.overlayStore.get().layers.at(-1)?.props?.tab === 'online' &&
    panel.onlineStore.get().providersPhase === 'loading')
  await page.evaluate(() => {
    settingsTab(null)
    panel.onlineStore.set({ providers: {} })
  })
  await page.setViewportSize({ width: 980, height: 650 })
  await open()
  await row('加载中').nth(6).waitFor()
  await shot('sources-loading')
  assert.equal(await row('加载中').count(), 7)
  for (const item of await row('加载中').all()) assert.equal(await item.isDisabled(), true)
  await page.evaluate(() => window.finishProviders())
  await page.waitForFunction(() => panel.onlineStore.get().providersPhase === 'ready')
  await row('加载中').first().waitFor({ state: 'detached' })
  assert.equal(await row('加载中').count(), 0)
  assert.equal(await row('QQ 音乐').isDisabled(), false)
  await showAccount()
  await page.getByRole('menuitem', { name: '退出登录' }).click()
  await page.getByRole('button', { name: '退出登录', exact: true }).click()
  assert.deepEqual(await page.evaluate(() => logoutRequests), ['netease'])
  console.log('来源菜单深浅色、账号确认、键盘、切换来源、服务器配置、洛雪平台、窄屏和加载状态通过')
}
