// node scripts/test-visualizers.mjs --lyric-match
// 只使用合成的候选、封面和歌词。可通过 DSH_STUDIO_UI_ROOT 指向本机的主题及原语。
import assert from 'node:assert/strict'
import { join } from 'node:path'

export async function checkLyricMatch(page) {
  page.setDefaultTimeout(4500)
  const pick = page.locator('.mp-lym-pick')
  const line = page.locator('.mp-lym-line')
  const sub = page.locator('.mp-lym-sub')
  const save = page.locator('.mp-lym-foot-right button').last()
  const preview = page.locator('.mp-lym-preview')
  const search = page.locator('.mp-lym-search input')
  const shots = process.env.DSH_MATCH_SHOTS
  async function capture(name) {
    if (!shots) return
    await page.waitForTimeout(260)
    await page.locator('.mp-lym-window').screenshot({ path: join(shots, name + '.png') })
  }
  const sources = ['netease', 'amll', 'qq', 'kugouLite', 'qishui'].map(id => ({ id }))
  const coverUrl = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 160
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createLinearGradient(0, 0, 120, 160)
    gradient.addColorStop(0, 'midnightblue')
    gradient.addColorStop(1, 'lightseagreen')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 160, 160)
    ctx.fillStyle = 'ivory'
    ctx.beginPath()
    ctx.arc(104, 52, 26, 0, 2 * Math.PI)
    ctx.fill()
    return canvas.toDataURL()
  })
  const title = '夜空下的海岸（Night Sky）'
  const requests = []
  let failures = 0
  let submitted
  let server = false
  let releasePreview
  const slowPreview = new Promise(resolve => { releasePreview = resolve })
  await page.route('**/music/lyric-match/**', async route => {
    const url = new URL(route.request().url())
    const source = url.searchParams.get('source')
    const platform = url.searchParams.get('platform')
    const id = url.searchParams.get('id')
    const reply = json => route.fulfill({ json: { ok: true, ...json } })
    if (url.pathname.endsWith('/sources')) return reply({ sources: server ? [{ id: 'qq' }] : sources })
    if (url.pathname.endsWith('/search')) {
      requests.push([source, url.searchParams.get('q')])
      return reply({ candidates: [title, '海岸（演奏版）', '海岸（现场版）', '夜空下的海岸 · 长标题测试'.repeat(6)].map((name, i) => ({
        title: name, coverUrl, artists: ['北方工作室', 'Nova'], album: '潮汐', score: 100 - i * 12,
        durationMatched: true, source, id: source === 'amll' && i < 2 ? '0' : String(i),
        platform: source === 'amll' ? (i ? 'qq' : 'ncm') : undefined,
      })) })
    }
    if (server) return reply({ raw: { type: 'local', lrcContent: submitted.lrc } })
    if (platform === 'ncm') return reply({ raw: { type: 'local', lrcContent: "[00:00.00]It's a quiet day\n[00:05.00]次の行" } })
    if (id === '1' && failures++ === 0) return reply({ ok: false, error: 'preview error' })
    if (id === '2') return reply({ lrc: '' })
    if (id === '3') {
      await slowPreview
      return reply({ lrc: '[00:00.00]stale' })
    }
    const label = platform || (source === 'netease' ? '海岸时间轴 · 第一行' : source)
    return reply({
      lrc: '[00:00.00]' + label + '\n[00:04.00]第二句\n[00:08.00]第三句',
      translation: '[00:00.00]第一句译文',
      wordLevel: true,
      lines: [
        { t: 0, end: 3, text: label, words: [{ t: 0, end: 3, text: label }] },
        { time: 4, end: 8, text: '第二句' },
        { time: 8, end: 15, text: '第三句' },
        { t: 16, end: 22, text: '长行'.repeat(30), words: Array.from({ length: 30 }, (_, i) =>
          ({ t: 16 + i / 5, end: 16 + (i + 1) / 5, text: '长行' })) },
        { t: 24, end: 28, text: 'Wind,  water and light!', words: ['Wind', 'water', 'and', 'light'].map((text, i) =>
          ({ t: 24 + i, end: 25 + i, text })) },
        { t: 28, end: 32, text: '星空と海', words: ['星', '空', 'と', '海'].map((text, i) =>
          ({ t: 28 + i, end: 29 + i, text })) },
        { t: 32, end: 36, text: 'Sea breeze', words: [{ t: 32, end: 34, text: 'Sea ' }, { t: 34, end: 36, text: 'breeze' }] },
        { t: 36, end: 40, text: 'Original line', words: [{ t: 36, end: 40, text: 'mismatch' }] },
      ],
    })
  })
  await page.route('**/music/lyrics/match-apply', route => {
    submitted = route.request().postDataJSON()
    return route.fulfill({ json: { ok: true } })
  })
  // 模拟 150% 缩放下的宿主窗口，保留独立的侧栏与标题栏。
  await page.setViewportSize({ width: 1706, height: 1018 })
  await page.evaluate(({ title, coverUrl }) => {
    document.getElementById('stage').style.inset = '40px 0 0 328px'
    const sidebar = document.createElement('button')
    sidebar.id = 'host-sidebar'
    sidebar.textContent = 'DSH'
    sidebar.style.cssText = 'position:fixed;left:24px;top:72px'
    sidebar.onclick = () => { sidebar.dataset.clicked = 'true' }
    document.body.prepend(sidebar)
    sidebar.focus()
    const api = window.panel
    const player = api.player
    let time = 1.5
    const updates = new Set()
    player.subscribeTime = fn => { updates.add(fn); return () => updates.delete(fn) }
    player.getPlaybackTime = () => ({ currentTime: time })
    window.seekMatch = t => { time = t; updates.forEach(fn => fn()) }
    window.openMatch = (online = true, provider = 'netease') => {
      const track = { title, artist: '北方工作室', album: '潮汐', coverUrl, path: online ? 'online:' + provider + ':123' : 'D:/music/coast.flac',
        onlineProvider: online ? provider : '', onlineId: online ? '123' : '' }
      player.getSnapshot = () => ({ queue: [track], index: 0, playing: false })
      const layer = { kind: 'lyricMatch', props: { track, online, applyToRecord: true } }
      controlRoot.render(React.createElement('div', { className: 'mpv3-root' },
        React.createElement('div', { className: 'mp-np is-open' }),
        React.createElement(api.LyricMatchDialog, { layer, onClose: () => controlRoot.render(null) })))
    }
    openMatch()
  }, { title, coverUrl })

  await line.waitFor()
  const stage = page.locator('#stage')
  const mask = page.locator('.mp-lym-layer')
  const dialog = page.locator('.mp-lym-window')
  const sidebar = page.locator('#host-sidebar')
  assert.deepEqual(await mask.boundingBox(), await stage.boundingBox())
  assert.deepEqual(await dialog.boundingBox(), { x: 505, y: 161, width: 1024, height: 736 })
  assert.equal(await search.evaluate(el => el === document.activeElement), true)
  assert.equal(await search.evaluate(el => getComputedStyle(el).outlineStyle), 'none')
  await sidebar.click()
  assert.equal(await sidebar.getAttribute('data-clicked'), 'true')
  assert.equal(await dialog.isVisible(), true)
  if (shots) await page.screenshot({ path: join(shots, 'workspace.png') })
  await stage.evaluate(el => { el.style.inset = '40px 0 0 1056px' })
  assert.equal(await page.locator('.mp-lym-body').evaluate(el => getComputedStyle(el).flexDirection), 'column')
  assert.deepEqual(await mask.boundingBox(), await stage.boundingBox())
  await stage.evaluate(el => { el.style.inset = '0' })
  await page.setViewportSize({ width: 1360, height: 960 })
  await page.locator('.mp-np').evaluate(el => el.requestFullscreen())
  await page.locator('.mp-np > .mp-lym-layer').waitFor()
  await page.evaluate(() => document.exitFullscreen())
  await page.locator('.mpv3-root > .mp-lym-layer').waitFor()
  assert.equal(requests.length, 1, 'fullscreen changes preserve the results without another search')
  await capture('online')
  assert.equal(await line.textContent(), '海岸时间轴 · 第一行')
  assert.equal(await sub.textContent(), '第一句译文')
  assert.equal(await page.locator('.mp-lym-file').count(), 0)
  assert.equal(await page.locator('.mp-lym-result-check').count(), 1)
  assert.equal(await save.isEnabled(), true)
  assert.equal(await search.inputValue(), title)
  assert.match(await line.locator('span').first().evaluate(el => el.style.backgroundImage), /50%/)
  await page.evaluate(() => seekMatch(21))
  await page.waitForFunction(() => document.querySelector('.mp-lym-line')?.scrollLeft > 0)
  async function checkText(time, expected) {
    await page.evaluate(t => seekMatch(t), time)
    await page.waitForFunction(text => document.querySelector('.mp-lym-line')?.title === text, expected)
    assert.equal(await line.textContent(), expected)
  }
  await checkText(25.5, 'Wind,  water and light!')
  assert.match(await line.locator('span').filter({ hasText: 'water' }).evaluate(el => el.style.backgroundImage), /50%/)
  await checkText(29, '星空と海')
  await checkText(33, 'Sea breeze')
  await checkText(38, 'Original line')
  await page.evaluate(() => seekMatch(5))
  await page.waitForFunction(() => document.querySelector('.mp-lym-line')?.textContent === '第二句')
  assert.equal(await sub.textContent(), '第三句')
  await pick.nth(1).click()
  await preview.locator('button').waitFor()
  assert.equal(await save.isDisabled(), true)
  await preview.locator('button').click()
  await line.waitFor()
  await pick.nth(2).click()
  await preview.locator('button').waitFor()
  assert.equal(await save.isDisabled(), true)
  await pick.nth(3).click()
  await preview.locator('[role=status]').waitFor()
  assert.equal(await save.isDisabled(), true)
  await search.fill('自定义')
  await page.locator('.mp-lym-tabs [role=tab]').nth(1).click()
  await line.waitFor()
  assert.deepEqual(requests.at(-1), ['amll', title])
  await checkText(1, "It's a quiet day")
  const gaps = await line.locator('span').evaluateAll(nodes => nodes.filter(el => el.textContent === ' ').map(el => el.offsetWidth))
  assert.equal(gaps.length, 3)
  assert.ok(gaps.every(width => width > 0), 'word spaces occupy visible width')
  if (shots) {
    await page.waitForTimeout(260)
    await preview.screenshot({ path: join(shots, 'spacing.png') })
  }
  releasePreview()
  await pick.nth(1).focus()
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => document.querySelector('.mp-lym-line')?.textContent === 'qq')
  assert.equal(await page.locator('.mp-lym-result-check').count(), 1)
  await save.click()
  await page.locator('.mp-lym-window').waitFor({ state: 'detached' })
  assert.equal(await sidebar.evaluate(el => el === document.activeElement), true)
  await sidebar.evaluate(el => el.remove())
  assert.equal(submitted.applyCover, false)
  assert.equal(submitted.applyMetadata, false)
  assert.match(submitted.lrc, /qq/)
  assert.match(submitted.lrc, /第一句译文/)
  await page.evaluate(() => { document.body.removeAttribute('data-ds-dark-theme'); openMatch(false) })
  await pick.first().waitFor()
  assert.equal(await save.isDisabled(), true)
  assert.equal(await page.locator('.mp-lym-file-name').textContent(), 'coast.flac')
  await search.fill('自定义')
  await page.locator('.mp-lym-tabs [role=tab]').nth(2).click()
  await pick.first().click()
  await line.waitFor()
  assert.deepEqual(requests.at(-1), ['qq', '自定义'])
  await capture('local')
  await page.locator('.mp-lym-switches [role=switch]').nth(1).click()
  assert.match(await page.locator('.mp-lym-info-artist').textContent(), /Nova/)
  await page.locator('.mp-lym-switches [role=switch]').nth(1).click()
  for (const [width, height] of [[960, 605], [540, 780], [380, 640]]) {
    await page.setViewportSize({ width, height })
    await capture('narrow-' + width)
    const tooWide = await page.locator('.mp-lym-window,.mp-lym-body,.mp-lym-left,.mp-lym-right,.mp-lym-foot,.mp-lym-result').evaluateAll(
      nodes => nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.className))
    assert.deepEqual(tooWide, [])
  }
  await page.locator('.mp-lym-source button').first().click()
  await page.keyboard.press('Escape')
  await page.locator('.mp-lym-source button[aria-expanded=false]').first().waitFor()
  await page.keyboard.press('Escape')
  await page.locator('.mp-lym-window').waitFor({ state: 'detached' })
  server = true
  await page.setViewportSize({ width: 1280, height: 820 })
  await page.evaluate(() => openMatch(true, 'navidrome'))
  await line.waitFor()
  assert.deepEqual(requests.at(-1), ['qq', title])
  assert.equal(await line.textContent(), 'qq')
  assert.equal(await sub.textContent(), '第一句译文')
  await page.locator('.mp-lym-foot-left button').first().click()
  await page.locator('.mp-lym-window').waitFor({ state: 'detached' })
  assert.equal(submitted.noAutoMatch, true)
  assert.equal(submitted.path, 'online:navidrome:123')
  console.log('Lyric match gallery OK')
}
