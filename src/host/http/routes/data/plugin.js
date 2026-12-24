/**
 * 插件自身数据：查看、按类别清空、批量导出歌词。
 *
 * 一个域一个叶，沿用既有约定——
 * handleXxxRoutes(ctx, req, res, route)，命中返回 true，用 ok/err 包装响应。
 */
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fail, readJson, sendJson } from '../../http.js'
import { readNotes, changeNotes } from '../../../stores/song-notes.js'
import { inspectData } from '../../../services/media/plugin-data.js'
import { clearAllPluginData, clearOneCategory } from '../../../app/data-clear.js'

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleDataPluginRoutes(ctx, req, res, route) {
  const { settings, lyricRecords, LYRIC_EXPORT_EXT, lyricExportName, resetData, favorites, playlists, stats, playback, mediaCache } = ctx
  const { pathname, method } = route

  if (pathname === '/notes' && method === 'GET') return ok(res, 200, await readNotes(settings.dir))
  if (pathname === '/notes' && method === 'POST') {
    try {
      const updated = await changeNotes(settings.dir, await readJson(req, 32 * 1024 * 1024))
      if (!updated) return err(res, 409, 'CONFLICT', '笔记已更新，请重新打开')
      return ok(res, 200, updated)
    } catch (error) { return err(res, 400, 'NOTES_WRITE', error.message) }
  }

  if (pathname === '/data' && method === 'GET') {
    try {
      return ok(res, 200, { ok: true, ...(await inspectData(settings.dir)) })
    } catch (error) {
      return err(res, 500, 'DATA_FAILED', String(error?.message ?? error))
    }
  }

  if (pathname === '/data/clear' && method === 'POST') {
    let body
    try {
      body = await readJson(req)
    } catch {
      return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
    }
    const category = typeof body?.category === 'string' ? body.category : ''
    if (category === 'lyrics') ctx.nowPlaying?.stop()
    if (category === 'lyrics' || category === 'library') ctx.localLyricMatcher?.clear()
    if (category !== '') {
      const config = await settings.read()
      try {
        // 类别 → 文件与内存副本的映射在 app/data-clear.js（唯一真源）。
        const result = await clearOneCategory({
          dir: settings.dir,
          roots: Array.isArray(config.roots) ? config.roots : [],
          category,
          confirmTrash: body.confirmTrash,
          stores: { favorites, playlists, stats, playback, lyricRecords, mediaCache, library: ctx.library },
        })
        if (!result.ok) return err(res, 400, 'BAD_CATEGORY', '该类别不能单独清空')
        return ok(res, 200, { ok: true, ...result.cleared, category })
      } catch (error) {
        if (error.code === 'TRASH_CONFIRM_REQUIRED') return err(res, 409, error.code, error.message)
        return err(res, 500, 'CLEAR_FAILED', String(error?.message ?? error))
      }
    }
    if (body?.confirm !== 'clear-all') {
      return err(res, 400, 'CONFIRM_REQUIRED', '缺少清空确认')
    }
    if (typeof resetData !== 'function') {
      return err(res, 503, 'RESET_UNAVAILABLE', '数据重置不可用')
    }
    try {
      const config = await settings.read()
      ctx.localLyricMatcher?.clear()
      const clear = () => clearAllPluginData({
        library: ctx.library,
        dir: settings.dir,
        roots: Array.isArray(config.roots) ? config.roots : [],
        resetData,
        confirmTrash: body.confirmTrash,
      })
      const cleared = ctx.sourceModules ? await ctx.sourceModules.resetWith(clear) : await clear()
      return ok(res, 200, { ok: true, ...cleared })
    } catch (error) {
      if (error.code === 'TRASH_CONFIRM_REQUIRED') return err(res, 409, error.code, error.message)
      return err(res, 500, 'RESET_FAILED', String(error?.message ?? error))
    }
  }

  // Folia's 批量导出歌词: every cached lyric text as a file under <data>/exports/.
  if (pathname === '/data/export-lyrics' && method === 'POST') {
    try {
      const keys = typeof lyricRecords.listKeys === 'function' ? await lyricRecords.listKeys() : []
      const stamp = new Date().toISOString().slice(0, 19).replace(/[:]/g, '').replace('T', '-')
      const dir = join(settings.dir, 'exports', 'lyrics-' + stamp)
      const used = new Set()
      let count = 0
      for (const key of keys) {
        if (typeof lyricRecords.readPayload !== 'function') break
        const payload = await lyricRecords.readPayload(key)
        if (payload === null || typeof payload.text !== 'string' || payload.text.trim() === '') continue
        const ext = LYRIC_EXPORT_EXT[payload.formatHint] || 'lrc'
        const base = lyricExportName(key)
        let name = base + '.' + ext
        let copy = 2
        while (used.has(name.toLowerCase())) {
          name = base + ' (' + String(copy) + ').' + ext
          copy += 1
        }
        used.add(name.toLowerCase())
        await mkdir(dir, { recursive: true })
        await writeFile(join(dir, name), payload.text, 'utf8')
        count += 1
      }
      if (count === 0) {
        await rm(dir, { recursive: true, force: true }).catch(() => {})
        return ok(res, 200, { ok: true, dir: null, count: 0 })
      }
      return ok(res, 200, { ok: true, dir, count })
    } catch (error) {
      return err(res, 500, 'EXPORT_FAILED', String(error?.message ?? error))
    }
  }

  return false
}
