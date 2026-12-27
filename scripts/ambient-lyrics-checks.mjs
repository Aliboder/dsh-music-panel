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
  for (const value of [24, 30, 60, 'off', 15]) {
    await rate.click()
    await page.getByText(value === 'off' ? '跟随' : value + ' fps', { exact: true }).last().click()
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('music.prefs.v2')))
    assert.equal(saved.chatLyricsBackgroundEnabled, true)
    assert.equal(saved.chatLyricsFrameRate, value)
  }
  await toggle.click()
  await rate.waitFor({ state: 'detached' })
  await toggle.click()
  await rate.waitFor()

  await page.evaluate(() => {
    settingsTab(null)
    const h = React.createElement
    const Frame = musicSlots.get('music-chat-lyrics')
    const Host = musicSlots.get('music-ambient-lyrics')
    const Dock = musicSlots.get('music-lyrics-above')
    panel.prefsStore.set({ composerLyrics: false })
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
      if (path === '/music/now-playing') return Response.json({ ok: true, status: 'connected', revision: 'demo',
        track: { title: '外部播放器', durationSec: 60 }, paused: false, progressMs: 1000,
        lyric: { raw: '[00:00.00]外部测试行\n[00:10.00]下一行' } })
      if (path === '/music/lyrics' && url.includes('pure.flac')) return Response.json({ ok: true, pureMusic: true })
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
          h(Dock), h('textarea', { id: 'typing' }), h('div', { style: { height: 1600 } }, '聊天正文')))),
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
  const conversation = page.locator('[data-conversation-content]')
  await conversation.evaluate(el => el.dataset.conversationVariant = 'embedded')
  await stage.waitFor({ state: 'detached' })
  await conversation.evaluate(el => el.dataset.conversationVariant = 'standalone')
  await waitForLine('本地测试行')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await stage.waitFor({ state: 'detached' })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await waitForLine('本地测试行')
  // 聊天背景从冷启动切换样式，覆盖时计独立分包与其他 Folia 样式。
  const modes = await page.evaluate(() => panel.FOLIA_STYLE_META.map(item => item.id).filter(id => id !== 'classic'))
  for (const mode of [...modes, 'pendolo', 'classic']) {
    await page.evaluate(lyricStyle => panel.prefsStore.set({ lyricStyle }), mode)
    await stage.locator('[data-visualizer-style="' + mode + '"]').waitFor({ timeout: 15000 })
  }
  await waitForLine('本地测试行')
  console.log('聊天背景成功挂载并切换', modes.length + 2, '款歌词样式')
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
  const dock = page.locator('.mp-composer-lyrics')
  await page.evaluate(() => panel.prefsStore.set({ composerLyrics: true }))
  await dock.filter({ hasText: '在线测试行' }).waitFor()
  await page.evaluate(() => updateMusic({ playing: false }))
  await stage.waitFor({ state: 'detached' })
  await page.evaluate(() => panel.prefsStore.set({ externalLyricsEnabled: true }))
  await waitForLine('外部测试行')
  await dock.filter({ hasText: '外部测试行' }).waitFor()
  await page.evaluate(() => updateMusic({ playing: true }))
  await waitForLine('在线测试行')
  await dock.filter({ hasText: '在线测试行' }).waitFor()
  await page.evaluate(() => panel.prefsStore.set({ externalLyricsEnabled: false, idleLyricsEnabled: true, idleLyricsDelaySec: 1 }))
  const idle = page.locator('.mp-ambient-fullscreen:popover-open')
  await idle.waitFor()
  assert.equal(await idle.evaluate(el => el.inert), true)
  await page.evaluate(() => panel.prefsStore.set({ idleLyricsEnabled: false }))
  await stage.waitFor()
  await input.click()
  await input.fill('')
  await page.keyboard.type('abc')
  assert.equal(await input.inputValue(), 'abc')
  await page.evaluate(() => updateMusic({ queue: [{ path: 'pure.flac', title: '纯音乐', durationSec: 60 }] }))
  await dock.filter({ hasText: '纯音乐' }).waitFor()
  await page.waitForFunction(() => !document.querySelector('.mp-ambient-stage')?.textContent.includes('在线'))
  await stage.waitFor()
  await page.evaluate(() => updateMusic({ queue: [{ kind: 'podcast', path: 'talk', title: '播客' }] }))
  await stage.waitFor({ state: 'detached' })
  await page.evaluate(() => updateMusic({ queue: [{ path: 'ambient.flac', title: '本地测试', durationSec: 60 }] }))
  await waitForLine('本地测试行')
  await page.evaluate(() => panel.prefsStore.set({ chatLyricsBackgroundEnabled: false }))
  await anchor.waitFor({ state: 'detached' })
  await dock.filter({ hasText: '本地测试行' }).waitFor()
  console.log('聊天歌词通过设置、切歌、正文交互、暂停恢复、外部播放器、待机、输入框歌词与关闭检查')
}
