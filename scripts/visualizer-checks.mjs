import assert from 'node:assert/strict'

export async function checkStageImages(page) {
  await page.evaluate(async () => {
    const key = 'music.prefs.v2'
    const { mpBackupImagePrefs: backup, mpChangeImages: change, mpClearImages: clear, mpRestoreImagePrefs: restore } = panel
    const verify = (ok, message) => { if (!ok) throw Error(message) }
    // A valid PNG with padding larger than a localStorage entry after base64 encoding.
    const canvas = document.createElement('canvas')
    const png = await new Promise(resolve => canvas.toBlob(resolve))
    const migrated = (await backup()).monetPortraitImage
    verify(migrated?.name === 'old' && migrated.url === canvas.toDataURL(), '旧图迁移后内容不符')
    verify(JSON.parse(localStorage.getItem(key)).monetPortraitImage.assetKey, '旧图没有转为图片引用')
    const file = new File([png, new Uint8Array(4 * 1024 * 1024)], 'portrait.png', { type: 'image/png' })
    await change('monetPortraitImage', [file], prefs => ({ monetTuning: { ...prefs.monetTuning, portraitSource:'custom' } }))
    const raw = () => JSON.parse(localStorage.getItem(key))
    const ref = raw().monetPortraitImage
    verify(ref?.size === file.size && !ref.url && ref.assetKey, '大图未独立保存')
    const exported = await backup()
    verify(exported.monetPortraitImage.url.startsWith('data:image/png;base64,'), '不可移植的备份')
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = function (k, value) {
      if (k === key) throw new DOMException('test quota','QuotaExceededError')
      return original.call(this, k, value)
    }
    try {
      await restore({ monetPortraitImage: { name:'small', url:canvas.toDataURL() } })
      throw Error('应当报告配额失败')
    } catch (err) {
      verify(err.name === 'QuotaExceededError', '配额错误没有上报')
    } finally { Storage.prototype.setItem = original }
    verify((await backup()).monetPortraitImage.url === exported.monetPortraitImage.url, '失败覆盖了旧图')
    await clear(false)
    verify(raw().monetPortraitImage === null, '未清空引用')
    await restore(exported)
    verify((await backup()).monetPortraitImage.url === exported.monetPortraitImage.url, '备份恢复不一致')
    await restore({cappellaCustomAvatarImages:[{url:canvas.toDataURL(),name:'one',id:'one'}]})
    verify((await backup()).cappellaCustomAvatarImages[0].name === 'one', '头像未恢复')
    await clear(false)
    verify(!(await indexedDB.databases()).some(item => item.name === 'dsh-music.visual-assets.v1'), '图片库未清空')
  })
  console.log('大图保存、配额失败回滚、备份恢复、分类清理通过')
}

// 逐次刷新文档，只让真正发出的 require.async 请求加载对应脚本。
export async function checkColdStarts(page, setup, modes, errors) {
  for (const mode of modes) {
    await setup(mode)
    await page.evaluate(mode => show(mode), mode)
    const layer = page.locator('[data-visualizer-style="' + mode + '"]')
    await layer.waitFor({ state: 'visible', timeout: 30000 })
    await page.waitForFunction(() => {
      const el = document.querySelector('[data-visualizer-style]')
      return el && (el.innerText.trim() || el.querySelector('canvas,svg,img'))
    }, null, { timeout: 18000 })
    const observation = await page.evaluate(() => ({ fallback: window.usedFallback, chunks: window.chunks.sort() }))
    assert.equal(observation.fallback, false, mode + ' 首次加载出现兜底歌词')
    assert.deepEqual(observation.chunks, ['client.backgrounds.js', mode === 'pendolo' ? 'client.pendolo.js' : 'client.visual.js'])
    assert.deepEqual(errors, [])
    console.log('冷启动通过', mode)
  }
  for (const file of ['client.visual.js', 'client.backgrounds.js', 'client.pendolo.js']) {
    const mode = file === 'client.pendolo.js' ? 'pendolo' : 'classic'
    await setup(mode)
    await page.evaluate(({ mode, file }) => {
      window.failOnce = file
      show(mode)
    }, { mode, file })
    if (file === 'client.backgrounds.js') {
      // 背景包单独失败时仍能直出样式，这种降级不应该出现纯文本。
      await page.waitForFunction(() => document.getElementById('stage').innerText.trim().length > 0, null, { timeout: 15000 })
      assert.equal(await page.evaluate(() => usedFallback), false)
    } else await page.locator('.mp-np-lyrics-inner').waitFor({ timeout: 15000 })
    await page.evaluate(() => window.hideStage())
    await page.waitForFunction(() => !document.getElementById('stage').childElementCount)
    await page.evaluate(mode => show(mode), mode)
    await page.locator('[data-visualizer-style="' + mode + '"]').waitFor({ state: 'visible', timeout: 18000 })
    assert.equal(await page.evaluate(key => chunks.filter(x => x === key).length, file), 2)
    assert.deepEqual(errors, [])
    console.log('分包失败重试通过', file)
  }
}

export async function checkSwitches(page, errors) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  await page.evaluate(() => {
    window.contextLosses = 0
    document.getElementById('stage').addEventListener('webglcontextlost', () => { window.contextLosses++ }, true)
  })
  const sample = async () => {
    await cdp.send('HeapProfiler.collectGarbage')
    const { metrics } = await cdp.send('Performance.getMetrics')
    return Math.round(metrics.find(m => m.name === 'JSHeapUsedSize').value / 1048576)
  }
  const heaps = []
  for (let cycle = 0; cycle < 4; cycle++) {
    await page.setViewportSize(cycle % 2 ? { width: 520, height: 740 } : { width: 890, height: 480 })
    await page.evaluate(async cycle => {
      const modes = ['classic', 'monet', 'still', 'pendolo', 'fume', 'sonnet', 'tilt', 'classic']
      for (let i = 0; i < 16; i++) {
        const seed = 'fixture-' + cycle + '-' + i
        show(modes[i % modes.length], { bgMode:'common', lyricColorMode: i % 2 ? 'light' : 'dark' }, { trackPath: seed, seed })
        await new Promise(r => requestAnimationFrame(r))
      }
    }, cycle)
    await page.waitForFunction(() => document.querySelectorAll('[data-visualizer-style]').length === 1 &&
      document.querySelector('[data-visualizer-style="classic"]') && document.querySelectorAll('[data-visualizer-background]').length === 1,
      null, { timeout: 20000 })
    await page.evaluate(() => window.hideStage())
    await page.waitForFunction(() => !document.querySelector('#stage canvas, [data-visualizer-style], [data-visualizer-background]'))
    await page.waitForTimeout(500)
    heaps.push(await sample())
    assert.deepEqual(errors, [])
  }
  console.log('64 次切换卸载后 JS 堆大小 (MiB)', heaps, '舞台上下文丢失事件', await page.evaluate(() => contextLosses))
  // 允许运行时字体与解码缓存预热。这里仅拦截明显的持续增长，不能度量物理显存。
  assert.ok(heaps.at(-1) < Math.max(heaps[0], heaps[1]) + 40, '多轮卸载后 JS 堆异常增长')
  await cdp.detach()
}
