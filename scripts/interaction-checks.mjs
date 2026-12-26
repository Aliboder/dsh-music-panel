import assert from 'node:assert/strict'

// 使用浏览页的合成曲库。拦截所有收藏请求，确认显式收藏不会翻转已有红心。
export async function checkSelectionBar(page) {
  const row = i => page.locator('.mpv3-row[data-index="' + i + '"]')
  const bar = page.locator('.mpv3-selection-bar')
  await row(0).click()
  await row(3).click({ modifiers: ['Shift'] })
  const paths = () => page.evaluate(() => panel.selectionStore.get().paths)
  assert.equal((await paths()).length, 4)
  await row(3).press('Shift+ArrowUp')
  assert.equal((await paths()).length, 3, '缩短连选时仍以最初点击的歌曲为起点')
  await row(2).press('Control+Space')
  assert.equal((await paths()).length, 2)
  for (const width of [340, 610, 1000, 1220]) {
    await page.setViewportSize({ width, height: 650 })
    assert.ok(await bar.evaluate(el => el.clientHeight <= 38 && el.scrollWidth <= el.clientWidth + 1), width + 'px 选中操作应保持一行')
  }
  await page.setViewportSize({ width: 440, height: 650 })
  const more = bar.getByRole('button', {name: '更多选中操作'})
  await more.click()
  await page.getByRole('menuitem', {name:'批量编辑'}).waitFor()
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === '更多选中操作')
  assert.equal((await paths()).length, 2)
  const selected = await paths()
  await page.evaluate(selected => {
    const before = window.fetch
    window.endLikeTest = () => { window.fetch = before }
    window.likeRequests = []
    panel.libraryStore.set({ favorites: [selected[0]] })
    window.fetch = async (url, init) => {
      if (!new URL(url, location.href).pathname.includes('/favorites')) return before(url, init)
      likeRequests.push(JSON.parse(init.body))
      return Response.json({ ok:true, favorites:selected, changed:1, skipped:0 })
    }
  }, selected)
  await bar.getByRole('button', {name:'收藏', exact:true}).click()
  await bar.getByRole('button', {name:'已收藏'}).waitFor()
  assert.deepEqual(await page.evaluate(() => window.likeRequests), [{paths:[selected[1]],favorite:true}])
  assert.ok(await bar.getByRole('button', {name:'已收藏'}).isDisabled())
  await page.evaluate(() => endLikeTest())
  await row(0).press('Control+a')
  assert.equal((await paths()).length, 360)
  await bar.getByRole('button', { name:'完成' }).click()
  await bar.waitFor({state:'detached'})
  await row(0).focus()
}
