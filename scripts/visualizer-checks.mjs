export async function checkStageImages(page) {
  await page.evaluate(async () => {
    const key = 'music.prefs.v2'
    const { mpBackupImagePrefs: backup, mpChangeImages: change, mpClearImages: clear, mpRestoreImagePrefs: restore } = panel
    const verify = (ok, message) => { if (!ok) throw Error(message) }
    // A valid PNG with padding larger than a localStorage entry after base64 encoding.
    const canvas = document.createElement('canvas')
    const png = await new Promise(resolve => canvas.toBlob(resolve))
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
