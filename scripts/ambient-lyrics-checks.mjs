// node scripts/test-visualizers.mjs --ambient。使用发布客户端和槽位注册，音频时钟与歌词响应均为合成数据。
import assert from 'node:assert/strict'
import { mountLibrary } from './browse-checks.mjs'

export async function checkAmbient(page) {
  page.setDefaultTimeout(6500)
  await mountLibrary(page)
  await page.evaluate(() => settingsTab('appearance'))
  const toggle = page.getByRole('switch', { name: '在聊天背景显示歌词' })
  await toggle.click()
  const rate = page.getByLabel('聊天背景帧率上限', { exact: true })
  await rate.click()
  await page.getByText('15 fps', { exact: true }).click()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('music.prefs.v2')))
  assert.equal(saved.chatLyricsBackgroundEnabled, true)
  assert.equal(saved.chatLyricsFrameRate, 15)

  await page.evaluate(() => {
    settingsTab(null)
    const h = React.createElement
    const Frame = musicSlots.get('music-chat-lyrics')
    const Host = musicSlots.get('music-ambient-lyrics')
    const listeners = new Set()
    const { player } = panel
    let snap = { ...player.getSnapshot(), index: 0, playing: true,
      queue: [{ title: '本地测试', path: 'ambient.flac', durationSec: 60 }] }
    player.getSnapshot = () => snap
    player.subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn) }
    window.updateMusic = patch => {
      snap = { ...snap, ...patch }
      for (const fn of listeners) fn()
    }
    window.ambientTicks = 0
    player.getTime = () => ({ currentTime: 1, duration: 60 })
    player.getPlaybackTime = () => { ambientTicks++; return player.getTime() }
    const original = window.fetch
    window.fetch = async url => {
      const path = new URL(url, location.href).pathname
      if (path === '/music/lyrics') return Response.json({ ok: true, lines: [
        { time: 0, end: 3, text: '本地测试行' }, { time: 3, end: 6, text: '下一行' },
      ] })
      if (path === '/music/online/lyric') return Response.json({ ok: true, lrc: '[00:00.00]在线测试行\n[00:03.00]下一行' })
      return original(url)
    }
    controlRoot.render(h(React.Fragment, null,
      h('div', { 'data-conversation-content': '', 'data-conversation-region': 'chat',
        'data-conversation-variant': 'standalone', style: { position: 'relative', height: '100%' } },
        h(Frame, { hero: false }, h('div', { 'data-conversation-scroll': '', style: { height: '100%', overflow: 'auto' } },
          h('textarea', { id: 'typing' }), h('div', { style: { height: 1600 } }, '聊天正文')))),
      h(Host)))
  })
  const anchor = page.locator('.mp-ambient-chat')
  const stage = anchor.locator('.mp-ambient-stage')
  await stage.waitFor()
  // 逐字样式会为已唱与未唱两层各绘制一份文字。
  const waitForLine = line => page.waitForFunction(text =>
    document.querySelector('.mp-ambient-chat .mp-ambient-stage')?.textContent.replace(/(.)\1+/gu, '$1').includes(text), line)
  await waitForLine('本地测试行')
  const timing = await page.evaluate(async () => {
    const start = performance.now()
    ambientTicks = 0
    let host = 0
    do {
      await new Promise(resolve => requestAnimationFrame(resolve))
      host++
    } while (performance.now() - start < 1100)
    return { ticks: ambientTicks, host, seconds: (performance.now() - start) / 1000 }
  })
  assert.ok(timing.ticks > 0 && timing.ticks <= Math.ceil(timing.seconds * 15) + 1, JSON.stringify(timing))
  console.log('聊天舞台 15 fps 和宿主动画帧采样', timing)
  const input = page.locator('#typing')
  await input.click()
  await page.keyboard.type('Typing')
  await input.press('Control+a')
  assert.equal(await input.evaluate(el => el.selectionEnd - el.selectionStart), 6)
  await page.mouse.move(300, 300)
  await page.mouse.wheel(0, 160)
  await page.waitForFunction(() => document.querySelector('[data-conversation-scroll]').scrollTop > 0)
  await page.evaluate(() => updateMusic({ queue: [
    { onlineProvider: 'netease', onlineId: '123', path: 'online:netease:123', title: '在线测试', durationSec: 60 },
  ] }))
  await waitForLine('在线测试行')
  assert.equal(await anchor.evaluate(el => el.inert), true)
  await page.evaluate(() => updateMusic({ playing: false }))
  await stage.waitFor({ state: 'detached' })
  await page.evaluate(() => updateMusic({ playing: true }))
  await stage.waitFor()
  await page.evaluate(() => panel.prefsStore.set({ idleLyricsEnabled: true, idleLyricsDelaySec: 1 }))
  const idle = page.locator('.mp-ambient-fullscreen:popover-open')
  await idle.waitFor()
  assert.equal(await idle.evaluate(el => el.inert), true)
  await page.evaluate(() => panel.prefsStore.set({ idleLyricsEnabled: false }))
  await stage.waitFor()
  await input.click()
  await input.fill('')
  await page.keyboard.type('abc')
  assert.equal(await input.inputValue(), 'abc')
  await page.evaluate(() => panel.prefsStore.set({ chatLyricsBackgroundEnabled: false }))
  await anchor.waitFor({ state: 'detached' })
  console.log('聊天歌词通过设置、后台切歌、正文交互、暂停恢复、待机切换和关闭检查')
}
