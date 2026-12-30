import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { mountLibrary } from './browse-checks.mjs'

// 通过真实设置页进入，使用发布分包。只用本地合成歌词与时钟，不请求音乐服务。
export async function checkStudio(page) {
  page.setDefaultTimeout(25000)
  await page.setViewportSize({ width: 1260, height: 850 })
  await mountLibrary(page)
  await page.evaluate(() => {
    const fetchAsset = window.fetch
    window.fetch = async url => {
      if (new URL(url, location.href).pathname === '/music/lyrics') {
        const lines = Array.from({ length: 10 }, (_, i) => ({ time: 3 * i, end: 3 * i + 2.9, text: '实时测试行' + i }))
        return Response.json({ ok: true, lines, offsetMs: 0 })
      }
      return fetchAsset(url)
    }
    const snap = panel.player.getSnapshot()
    panel.player.getSnapshot = () => ({ ...snap, queue: [{ title: '本地预览', path: 'studio.mp3', durationSec: 30 }], index: 0 })
    panel.player.getTime = panel.player.getPlaybackTime = () => ({ currentTime: 6.8, duration: 30 })
    panel.prefsStore.set({ bgMode: 'latent', latentDisplayMode: 'both' })
    settingsTab('appearance')
  })
  const open = page.getByText('打开歌词样式面板', { exact: true }).first()
  const studio = page.locator('.mp-folia-studio')
  const side = studio.locator('aside')
  const tabs = side.locator('.mp-studio-tabs')
  const click = (scope, name) => scope.getByText(name, { exact: true }).first().evaluate(element => element.click())
  async function checkInert(control, label) {
    await control.waitFor()
    assert.ok(await control.evaluate(el => {
      el.focus()
      return !!el.closest('[inert]') && document.activeElement !== el
    }), label + ' 禁用时不应接受键盘焦点')
  }
  async function checkSegments(name) {
    const overflow = await side.locator('.mp-studio-segments').evaluateAll(groups =>
      groups.filter(group => [group, ...group.querySelectorAll('[role=tablist],[role=tab]')].some(el =>
        el.clientWidth && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
      )).map(group => group.innerText))
    assert.deepEqual(overflow, [], name + ' 分段选项应完整显示')
  }
  const select = async name => {
    await click(tabs, name)
    await tabs.getByRole('tab', { name, selected: true }).waitFor()
    await checkSegments(name)
  }
  await open.waitFor()
  const settingsChoice = page.locator('.mp-set-row').filter({ has: open }).locator('.mp-set-val')
  await settingsChoice.waitFor()
  assert.ok((await settingsChoice.innerText()).trim())
  assert.ok(!(await page.evaluate(() => chunks.includes('client.studio.js'))))
  // 模拟主视觉包仍在下载，设置应已可用，且不需要时计分包。
  let release
  const delayed = new Promise(resolve => { release = resolve })
  await page.route('**/client.visual.js', async route => { await delayed; await route.continue() }, { times: 1 })
  await open.click()
  try {
    await side.waitFor()
    await page.waitForFunction(() => chunks.includes('client.visual.js'))
    assert.ok(!(await page.evaluate(() => chunks.includes('client.pendolo.js'))))
    assert.equal(await studio.locator('[data-visualizer-style]').count(), 0)
    await select('字幕')
    await select('歌词动画')
  } finally { release() }
  assert.equal(await tabs.getByRole('tab').count(), 5)
  assert.equal(await studio.locator('.mp-studio-view > .fixed > .backdrop-blur-xl').evaluate(node =>
    getComputedStyle(node).backdropFilter), 'none', '预览时不对整个工作区做实时模糊')
  if (process.env.DSH_STUDIO_UI_ROOT) {
    const rail = tabs.locator('div').first()
    assert.ok(await rail.evaluate(node => node.scrollWidth <= node.clientWidth + 1))
    await tabs.getByRole('tab', { name: '歌词动画' }).focus()
    await page.keyboard.press('End')
    await tabs.getByRole('tab', { name: '全局', selected: true }).waitFor()
    await page.keyboard.press('Home')
    await tabs.getByRole('tab', { name: '歌词动画', selected: true }).waitFor()
    const surface = studio.locator('.st-window').first()
    const dark = await surface.evaluate(node => getComputedStyle(node).backgroundColor)
    await page.evaluate(() => document.body.toggleAttribute('data-ds-dark-theme', false))
    await page.waitForFunction(before => getComputedStyle(document.querySelector('.st-window')).backgroundColor !== before, dark)
    await page.evaluate(() => document.body.toggleAttribute('data-ds-dark-theme', true))
  }
  await page.waitForFunction(() => {
    const imgs = document.querySelectorAll('.mp-folia-studio section [data-picture="image"] img')
    return imgs.length === 20 && Array.from(imgs).every(img => img.naturalWidth > 0)
  })
  // 原尺寸预览只影响排版，离屏绘制的物理像素应跟随实际显示大小。
  await page.waitForFunction(() => {
    const canvases = document.querySelectorAll('.mp-folia-studio section canvas[data-studio-shader=ready]')
    return canvases.length === 2 && Array.from(canvases).every(canvas => {
      const { width, height } = canvas.getBoundingClientRect()
      return width > 100 && canvas.width > 0 && canvas.height > 0 &&
        canvas.width <= width * devicePixelRatio + 8 && canvas.height <= height * devicePixelRatio + 8
    })
  })
  await click(studio, '实时')
  await page.waitForFunction(() => document.querySelector('.mp-folia-studio section')?.textContent.includes('实时测试行'))
  await studio.getByRole('button', { name: /暂停预览/ }).click()
  await studio.getByRole('button', { name: /继续预览|恢复预览|播放预览/ }).click()
  await click(studio, '内置')
  await click(studio, '商籁')
  await side.getByText('纹理分辨率', { exact: true }).waitFor()
  if (process.env.DSH_STUDIO_UI_ROOT) {
    const toggle = side.getByRole('switch').first()
    assert.ok(await toggle.getAttribute('aria-label'))
    assert.equal(await toggle.evaluate(node => node.offsetWidth), 36)
    await side.locator('.mp-select').first().click()
    await page.locator('[role="menu"],[role="listbox"]').first().waitFor()
    await page.keyboard.press('Escape')
    await side.locator('.mp-select.is-open').waitFor({ state: 'detached' })
    await studio.waitFor()
  }
  const slider = side.locator('input[type=range]').first()
  await slider.focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForFunction(() => panel.prefsStore.get().sonnetTuning.textureResolution === 1.75)
  await click(side, '默认')
  await page.waitForFunction(() => panel.prefsStore.get().sonnetTuning.textureResolution === 1.5)
  await side.getByRole('switch').first().click()
  await select('背景')
  await click(side, '通用')
  await select('字体')
  await checkInert(side.locator('input[type=range][min="0.85"][max="1.4"]').first(), '商籁自动字号')
  await click(side, '等宽')
  await select('字幕')
  await side.getByRole('switch').first().click()
  await select('全局')
  await click(side, '只用已分析')
  await page.keyboard.press('Escape')
  await studio.waitFor({ state: 'detached' })
  assert.deepEqual(await page.evaluate(() => {
    const prefs = JSON.parse(localStorage.getItem('music.prefs.v2'))
    return [panel.overlayStore.get().layers.map(l => l.kind), prefs.lyricStyle, prefs.sonnetTuning.textureResolution,
      prefs.lyricBeatEffects['sonnet.lensTear']?.on, prefs.bgMode, prefs.lyricFontStyle, prefs.hideTranslationSubtitle,
      prefs.lyricBeatEnabled, prefs.lyricBeatCachedOnly]
  }), [['settings'], 'sonnet', 1.5, false, 'common', 'mono', true, true, true])
  await page.evaluate(() => settingsTab('lyrics'))
  await open.click()
  await side.getByText('纹理分辨率', { exact: true }).waitFor()
  assert.equal(await side.getByRole('switch').first().getAttribute('aria-checked'), 'false')
  assert.equal(await page.evaluate(() => chunks.filter(item => item === 'client.studio.js').length), 1)
  const choices = ['调谐','商籁','凝彩','绘光','花火','町景','雾笺','米偌','隐喻','流光','心象','云阶','浮名','倾诉','回环','莫奈','时计','群唱','镜台','静止','随机']
  const playerScale = await page.evaluate(() => panel.prefsStore.get().lyricRenderScale)
  for (const name of choices) {
    console.log('检查样式', name)
    await click(studio.locator('section'), name)
    await page.waitForTimeout(200)
    await checkSegments(name)
    if (name === '调谐') {
      const strength = side.locator('input[type=range][min="0"][max="2"]').first()
      await strength.press('ArrowRight')
      await page.waitForFunction(() => panel.prefsStore.get().lyricBeatEffects['tune.actorBeat']?.strength > 1)
      assert.equal(await page.evaluate(() => panel.prefsStore.get().lyricBeatEffects['tune.actorBeat'].on), true)
      await strength.press('ArrowLeft')
      await page.waitForFunction(() => panel.prefsStore.get().lyricBeatEffects['tune.actorBeat']?.strength === 1)
    }
    if (name === '町景') {
      const motion = side.getByRole('switch', { name: '运镜', exact: true })
      const speed = side.locator('input[type=range][min="0.25"][max="3"]').first()
      await checkInert(speed, '町景运镜速度')
      await motion.click()
      await speed.press('ArrowRight')
      await page.waitForFunction(() => panel.prefsStore.get().machiTuning.motionSpeed > 1)
      await speed.press('ArrowLeft')
      await motion.click()
      await checkInert(speed, '町景运镜速度')
    }
    if (name === '雾笺') {
      const fog = side.getByRole('switch', { name: '慢慢起雾', exact: true })
      const fingers = side.getByRole('switch', { name: '手指抹掉', exact: true })
      await checkInert(fog, '仅余一种消失方式')
      await fingers.click()
      await fog.click()
      await page.waitForFunction(() => !panel.prefsStore.get().nebbiaTuning.fade.includes('fog'))
      await checkInert(fingers, '仅余一种消失方式')
      await fog.click()
      await fingers.click()
    }
    if (name === '镜台') {
      const canvas = studio.locator('section [data-visualizer-style=diorama] canvas').first()
      const speed = side.locator('input[type=range][min="0.55"][max="1.85"]').first()
      await canvas.waitFor()
      const before = Number(await speed.inputValue())
      await speed.press('ArrowRight')
      await page.waitForFunction(value => panel.prefsStore.get().dioramaTuning.cameraSpeed > value, before)
      const adjusted = await speed.inputValue()
      await page.keyboard.press('Escape')
      await studio.waitFor({ state: 'detached' })
      await settingsChoice.getByText('镜台', { exact: true }).waitFor()
      await open.click()
      await canvas.waitFor()
      assert.equal(await speed.inputValue(), adjusted, '重开镜台后恢复镜头速度')
      assert.equal(await page.locator('.mpv3-style-failure').count(), 0)
    }
    if (name === '绘光') {
      // 舞台保留播放页的布局坐标，绘制像素按预览尺寸缩减，不能影响播放页偏好。
      await page.waitForFunction(() => {
        const canvas = document.querySelector('.mp-folia-studio section [data-visualizer-style=lumiere] canvas')
        const width = canvas?.getBoundingClientRect().width
        return width > 100 && canvas.width >= width - 1 && canvas.width <= Math.ceil(canvas.clientWidth * 0.75) + 1
      })
      assert.equal(await page.evaluate(() => panel.prefsStore.get().lyricRenderScale), playerScale)
      const neighbours = side.getByRole('tablist', { name: '邻行' })
      const previous = neighbours.getByRole('tab', { name: '上一行 + 当前行', exact: true })
      const both = neighbours.getByRole('tab', { name: '上一行 + 当前行 + 下一行' })
      await previous.click()
      await page.waitForFunction(() => panel.prefsStore.get().lumiereTuning?.windowNeighbors === 1)
      await page.setViewportSize({ width: 340, height: 740 })
      await both.click()
      await page.waitForFunction(() => panel.prefsStore.get().lumiereTuning?.windowNeighbors === 2)
      await checkSegments('窄窗绘光')
      assert.equal(await previous.evaluate(node => node.offsetHeight), await both.evaluate(node => node.offsetHeight))
      await page.setViewportSize({ width: 1260, height: 850 })
    }
    if (name === '时计' || name === '莫奈') {
      if (name === '时计') {
        await studio.locator('section [data-visualizer-style=pendolo]').first().waitFor({ state: 'attached' })
        assert.equal(await page.evaluate(() => chunks.filter(item => item === 'client.pendolo.js').length), 1)
      }
      const label = name === '时计' ? '垂直位置' : '肖像位置'
      await side.getByText(label, { exact: true }).waitFor()
    }
    if (name === '凝彩') {
      await click(side, '添加图片')
      const dialog = studio.getByRole('dialog').last()
      await dialog.locator('input[type=file][multiple]').setInputFiles('src/host/assets/lyric-style-thumbs/classic.webp')
      await dialog.locator('img[src^="blob:"]').first().waitFor({ state: 'attached' })
      const frequency = dialog.locator('input.mp-range.mp-tempera-range').first()
      assert.ok(await frequency.evaluate(node => parseFloat(node.style.getPropertyValue('--mp-fill')) === node.valueAsNumber * 100))
      // 用分包内的 fflate 导出草稿，再从同一个 zip 追加。两份图片应有独立的引用。
      const [archive] = await Promise.all([
        page.waitForEvent('download'),
        click(dialog, '导出备份'),
      ])
      await dialog.locator('input[accept*=".zip"]').setInputFiles({
        name: archive.suggestedFilename(), mimeType: 'application/zip', buffer: await readFile(await archive.path()),
      })
      await dialog.locator('img[src^="blob:"]').nth(1).waitFor({ state: 'attached' })
      await page.keyboard.press('Escape')
      await page.waitForFunction(() => panel.prefsStore.get().temperaLayerImageAssets?.length === 2)
      await side.locator('img[src^="blob:"]').first().waitFor({ state: 'attached' })
      assert.ok(await page.evaluate(async () => {
        const saved = JSON.parse(localStorage.getItem('music.prefs.v2'))
        const images = saved.temperaLayerImageAssets
        if (new Set(images.map(item => item.id)).size !== 2 ||
            images.some((image, i) => !image.assetKey || image.url || image.id !== saved.temperaTuning.layerImages[i].id)) return false
        await panel.mpClearImages(false)
        return panel.prefsStore.get().temperaLayerImageAssets.length === 0
      }))
    }
    assert.doesNotMatch(await side.innerText(), /(?:options|ui|notifications|settings|common)\.\w+/)
  }
  assert.equal(await page.evaluate(() => panel.prefsStore.get().lyricStyle), 'random')
  const ordered = side.locator('[data-order-item]')
  const first = await ordered.first().getAttribute('data-order-item')
  const second = await ordered.nth(1).getAttribute('data-order-item')
  await ordered.first().focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForFunction(id => panel.prefsStore.get().lyricStyleRandomPool?.[1] === id, first)
  assert.equal(await ordered.first().getAttribute('data-order-item'), second)
  await side.getByText('重置', { exact: true }).click()
  await page.waitForFunction(() => panel.prefsStore.get().lyricStyleRandomPool == null)
  await page.setViewportSize({ width: 375, height: 700 })
  await select('字幕')
  assert.ok(await studio.evaluate(node => node.scrollWidth <= node.clientWidth + 1))
  await studio.locator('header button').first().click()
  await studio.waitFor({ state: 'detached' })
  await settingsChoice.getByText('随机', { exact: true }).waitFor()
  await page.evaluate(() => settingsTab(null))
  await page.setViewportSize({ width: 1690, height: 1000 })
  await page.evaluate(() => {
    panel.prefsStore.set({ lyricStyle: 'classic', bgMode: 'latent' })
    window.originalWorker = window.Worker
    window.Worker = class { constructor() { throw Error('模拟宿主禁用 Worker') } }
    Object.assign(document.getElementById('stage').style, { left: '320px', top: '40px' })
    controlRoot.render(null)
  })
  await page.waitForSelector('.mpv3-root', { state: 'detached' })
  await mountLibrary(page)
  await page.locator('button.mpv3-player-cover').click()
  await page.locator('.mp-cap-actions button:last-of-type').click()
  const player = page.locator('.mp-console')
  await player.locator('.mp-card-tabs').getByText('歌词', { exact: true }).click()
  const lyricEntry = player.locator('.mp-set-row').filter({ has: page.getByText('打开歌词样式面板', { exact: true }) })
  await lyricEntry.getByText('流光', { exact: true }).waitFor()
  assert.equal(await player.getByText('当前样式', { exact: true }).count(), 0)
  await lyricEntry.click()
  await studio.locator('.st-window').waitFor()
  await page.waitForFunction(() => {
    const rect = q => document.querySelector(q).getBoundingClientRect()
    const space = rect('.mpv3-root')
    const layer = rect('.mp-folia-studio')
    const box = rect('.mp-folia-studio .st-window')
    const dock = rect('.mp-console-dock')
    return layer.left === space.left && layer.top === space.top && layer.width === space.width &&
      !document.elementFromPoint(120, 360)?.closest('.mp-folia-studio') && box.top > space.top &&
      box.left > space.left && box.right < space.right && box.bottom < dock.top - 8 &&
      Math.abs((box.left + box.right) - (space.left + space.right)) < 2 &&
      document.elementFromPoint(dock.left + dock.width / 2, dock.top + dock.height / 2)?.closest('.mp-console-dock')
  })
  await page.waitForFunction(() => {
    const layers = Array.from(document.querySelectorAll('.mp-np [data-paper-shader]'))
    return layers.length >= 2 && layers.every(el => el.paperShaderMount?.currentSpeed === 0) &&
      document.querySelectorAll('.mp-folia-studio section [data-paper-shader] canvas').length === 2
  })
  await page.evaluate(() => { window.Worker = window.originalWorker })
  // 保持浏览器宽度不变，只改 DSH 工作区。布局应随音乐窗口改变。
  await page.evaluate(() => { document.getElementById('stage').style.left = '1040px' })
  await page.waitForSelector('.mp-folia-studio[data-split="false"]')
  assert.ok(await studio.evaluate(node => {
    const frame = node.querySelector('.st-window > .st-scroll')
    return frame.scrollWidth <= frame.clientWidth + 1 &&
      frame.querySelector('aside').getBoundingClientRect().top >= frame.querySelector('section').getBoundingClientRect().bottom - 1
  }))
  await click(studio.locator('section'), '绘光')
  await studio.locator('section [data-visualizer-style=lumiere] canvas').first().waitFor({ state: 'attached' })
  assert.equal(await page.locator('.mp-np [data-visualizer-style=classic]').count(), 1)
  assert.equal(await page.locator('.mp-np [data-visualizer-style=lumiere]').count(), 0)
  await page.keyboard.press('Escape')
  await studio.waitFor({ state: 'detached' })
  await lyricEntry.getByText('绘光', { exact: true }).waitFor()
  await page.locator('.mp-np [data-visualizer-style=lumiere] canvas').first().waitFor({ state: 'attached' })
  await page.waitForFunction(() => Array.from(document.querySelectorAll('.mp-np [data-paper-shader]'))
    .some(el => el.paperShaderMount?.currentSpeed > 0))
  await page.evaluate(() => { document.getElementById('stage').style.left = '320px' })
  await player.locator('.mp-card-tabs').getByText('外观', { exact: true }).click()
  await player.getByText('背景类型', { exact: true }).waitFor()
  assert.equal(await player.locator('.mp-sheet-cards input[type=range], .mp-tuning-grid, .mp-random-style-pool').count(), 0)
  const source = player.locator('.mp-select[aria-label="主题来源"]')
  await source.click()
  await page.getByText('本地主题', { exact: true }).filter({ visible: true }).first().click()
  await page.waitForFunction(() => panel.prefsStore.get().themeSource === 'cover')
  await source.getByText('本地主题', { exact: true }).waitFor()
  assert.ok(await source.locator('.mp-select-label').evaluate(el => el.scrollWidth <= el.clientWidth + 1))
  // 左边仍有 320px 侧栏。分别经过原先 760px 媒体查询的两侧，验证工作区没有再扣一次侧栏。
  for (const width of [375, 320, 1690 - 320]) {
    await page.setViewportSize({ width: 320 + width, height: 1000 })
    await page.waitForFunction(space => {
      const card = document.querySelector('.mp-console')
      return card?.clientWidth === Math.min(448, space - 32)
        && card.querySelector('.mp-cap-seek .mp-seek')?.clientWidth >= 80
        && Array.from(card.querySelectorAll('.mp-sheet-card, .mp-console-dock, .mp-cap-seek, .mp-select-label'))
          .every(el => el.scrollWidth <= el.clientWidth + 1)
    }, width)
  }
  await source.click()
  await page.getByText('默认', { exact: true }).filter({ visible: true }).first().click()
  await page.waitForFunction(() => panel.prefsStore.get().themeSource === 'default')
  assert.equal(await player.getByText('当前主题', { exact: true }).count(), 0)
  await player.getByText('背景类型', { exact: true }).click()
  await tabs.getByRole('tab', { name: '背景', selected: true }).waitFor()
  await click(side, '星空')
  await page.waitForFunction(() => panel.prefsStore.get().bgMode === 'sora')
  await click(side, '空')
  await page.waitForFunction(() => panel.prefsStore.get().bgMode === 'none')
  await side.locator('[role=radio][aria-checked=true]').getByText('空', { exact: true }).waitFor()
  await click(side, '隐现')
  await side.getByText('流体背景', { exact: true }).waitFor()
  // 同名的两个基础速度分别属于像素和流体。验证保存和返回都不会串行。
  const rates = side.locator('.st-row').filter({ has: page.getByText('基础速度', { exact: true }) }).locator('input[type=range]')
  assert.equal(await rates.count(), 2)
  const speed = Number(await rates.first().inputValue())
  const meshSpeed = await rates.last().inputValue()
  await rates.first().focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForFunction(old => panel.prefsStore.get().latentBackgroundTuning?.ditheringSpeed > old, speed)
  await page.keyboard.press('Escape')
  await studio.waitFor({ state: 'detached' })
  await player.getByText('打开歌词样式面板', { exact: true }).click()
  await tabs.getByRole('tab', { name: '歌词动画', selected: true }).waitFor()
  await select('背景')
  assert.ok(Number(await rates.first().inputValue()) > speed)
  assert.equal(await rates.last().inputValue(), meshSpeed)
  await page.keyboard.press('Escape')
  await studio.waitFor({ state: 'detached' })
  await player.locator('.mp-card-tabs').getByText('音频', { exact: true }).click()
  const volume = player.locator('.mp-range-row input.mp-range[aria-label="音量"]')
  await volume.waitFor()
  assert.ok(await volume.evaluate(node => {
    const row = node.closest('.mp-range-row')
    const readout = row.querySelector('.mp-range-readout')
    const rect = node.getBoundingClientRect()
    return parseFloat(node.style.getPropertyValue('--mp-fill')) === node.valueAsNumber * 100
      && readout.getBoundingClientRect().bottom <= rect.top + 1 && rect.width >= row.clientWidth * 0.85
  }), '音量填充跟随实际数值，滑杆在读数下方铺满整行')
  console.log('Folia 歌词样式面板通过，含随机排序、外观与背景入口、工作区缩放、播放页返回、设置页入口、按需加载、内置与实时预览、五个页签、21 个选项、保存和重开')
}
