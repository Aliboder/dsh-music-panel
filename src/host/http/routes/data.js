/**
 * 数据路由：收藏、移入回收站、回收站、插件数据、定位文件、标签、ReplayGain、歌词来源与匹配。
 */
import { spawn } from 'node:child_process'
import { mkdir, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fail, readJson, sendJson } from '../http.js'
import { describeLocalSources, resolveLocalLyrics } from '../../services/lyrics/local-lyrics.js'
import { readTags, writeTags } from '../../services/media/tags.js'
import { readReplayGain } from '../../services/media/replaygain.js'
import { clearData, clearDataCategory, inspectData, CLEARABLE_CATEGORIES } from '../../services/media/plugin-data.js'

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleDataRoutes(ctx, req, res, route) {
  const { settings, resolveTrack, playlists, stats, playback, favorites, mediaCache, resetData, lyricState, cacheDirOf, LYRIC_EXPORT_EXT, lyricExportName, lyricRecords, lyricPriorityOf, lyricFormatOrderOf, trash, online, lyricMatch } = ctx
  const { pathname, method, params } = route
    if (pathname === '/favorites' && method === 'GET') {
      const list = favorites === undefined ? [] : await favorites.list()
      return ok(res, 200, { ok: true, favorites: list })
    }

    if (pathname === '/favorites' && method === 'POST') {
      if (favorites === undefined) return err(res, 503, 'UNAVAILABLE', '收藏未启用')
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const file = await resolveTrack(body?.path, config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const result = await favorites.toggle(file)
      return ok(res, 200, { ok: true, favorite: result.favorite, favorites: result.favorites })
    }

    // Reveal a track in the OS file manager. Only files already inside the
    // configured roots reach this point; args are passed to spawn without a
    // shell, so the path cannot inject commands.
    // Move files into the plugin trash instead of deleting them, so duplicate
    // cleanup stays recoverable.
    if (pathname === '/remove' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const list = Array.isArray(body?.paths) ? body.paths : []
      if (list.length === 0) return err(res, 400, 'NO_PATHS', '没有要删除的文件')
      const moved = []
      const failed = []
      for (const raw of list) {
        if (typeof raw !== 'string') continue
        const file = await resolveTrack(raw, config.roots)
        if (file === null) {
          failed.push({ path: raw, error: '不在音乐目录内' })
          continue
        }
        let info
        try {
          info = await stat(file)
        } catch {
          failed.push({ path: raw, error: '文件不存在' })
          continue
        }
        if (!info.isFile()) {
          failed.push({ path: raw, error: '不是文件' })
          continue
        }
        try {
          await trash.moveIn(file, raw)
          moved.push(raw)
        } catch (error) {
          failed.push({
            path: raw,
            error: error instanceof Error ? error.message : '移动失败',
          })
        }
      }
      return ok(res, 200, { ok: true, moved, failed, trash: trash.dir })
    }

    if (pathname === '/trash' && method === 'GET') {
      try {
        return ok(res, 200, { ok: true, entries: await trash.list() })
      } catch (error) {
        return err(res, 500, 'TRASH_FAILED', String(error?.message ?? error))
      }
    }

    if (pathname === '/trash/restore' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      try {
        const result = await trash.restore(typeof body?.id === 'string' ? body.id : '')
        return ok(res, 200, { ok: true, path: result.path })
      } catch (error) {
        const code = error?.code === 'BAD_ID' ? 400 : error?.code === 'NOT_FOUND' ? 404 : error?.code === 'NO_PATH' ? 409 : 500
        return err(res, code, String(error?.code ?? 'RESTORE_FAILED'), String(error?.message ?? error))
      }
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
      if (category !== '') {
        if (!CLEARABLE_CATEGORIES.includes(category)) {
          return err(res, 400, 'BAD_CATEGORY', '该类别不能单独清空')
        }
        const config = await settings.read()
        try {
          const cleared = await clearDataCategory(settings.dir, category, Array.isArray(config.roots) ? config.roots : [])
          // Every store memoizes its file; clearing the files must also drop the memory copy,
          // or the next write puts the whole old payload back (and a restart reads the .bak).
          const forget = {
            favorites: favorites,
            playlists: playlists,
            stats: stats,
            playback: playback,
            lyrics: lyricRecords,
          }[category]
          if (forget !== undefined && forget !== null && typeof forget.invalidate === 'function') forget.invalidate()
          return ok(res, 200, { ok: true, ...cleared, category })
        } catch (error) {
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
        const cleared = await clearData(settings.dir, Array.isArray(config.roots) ? config.roots : [])
        await resetData()
        return ok(res, 200, { ok: true, ...cleared })
      } catch (error) {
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

    if (pathname === '/reveal' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const file = await resolveTrack(body?.path, config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      try {
        // Explorer parses its command line itself: the reliable form is
        // `/select,"C:\path\file.mp3"` with quotes hugging the comma. Node
        // would re-quote/escape that argument, so pass it verbatim.
        const opener =
          process.platform === 'win32'
            ? { name: 'explorer.exe', args: ['/select,"' + file + '"'], verbatim: true }
            : process.platform === 'darwin'
              ? { name: 'open', args: ['-R', file], verbatim: false }
              : { name: 'xdg-open', args: [dirname(file)], verbatim: false }
        const child = spawn(opener.name, opener.args, {
          detached: true,
          stdio: 'ignore',
          windowsVerbatimArguments: opener.verbatim,
        })
        // Without this listener an ENOENT would surface as an unhandled error.
        child.on('error', () => {})
        child.unref()
        return ok(res, 200, { ok: true })
      } catch (error) {
        return err(res, 500, 'REVEAL_FAILED', String(error?.message ?? error))
      }
    }

    // Open the plugin's own directory (cache or data) in the OS file manager. Only these
    // two locations are addressable: the path never comes from the request.
    if (pathname === '/reveal-dir' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const kind = body?.kind === 'cache'
        ? 'cache'
        : body?.kind === 'data'
          ? 'data'
          : body?.kind === 'exports'
            ? 'exports'
            : ''
      if (kind === '') return err(res, 400, 'BAD_REQUEST', '未知的目录')
      const config = await settings.read()
      const target = kind === 'cache'
        ? cacheDirOf(config)
        : kind === 'exports'
          ? join(settings.dir, 'exports')
          : settings.dir
      if (kind === 'cache') {
        if (mediaCache !== undefined && typeof mediaCache.ensure === 'function') await mediaCache.ensure()
        else await mkdir(target, { recursive: true })
      } else if (kind === 'exports') {
        await mkdir(target, { recursive: true })
      }
      try {
        const opener =
          process.platform === 'win32'
            ? { name: 'explorer.exe', args: [target] }
            : process.platform === 'darwin'
              ? { name: 'open', args: [target] }
              : { name: 'xdg-open', args: [target] }
        const child = spawn(opener.name, opener.args, { detached: true, stdio: 'ignore' })
        child.on('error', () => {})
        child.unref()
        return ok(res, 200, { ok: true, path: target })
      } catch (error) {
        return err(res, 500, 'REVEAL_FAILED', String(error?.message ?? error))
      }
    }

    // Editable tags: read the full field set, or rewrite it in place.
    if (pathname === '/tags' && method === 'GET') {
      const config = await settings.read()
      const file = await resolveTrack(params.get('path'), config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      try {
        const result = await readTags(file)
        return ok(res, 200, { ok: true, format: result.format, tags: result.tags })
      } catch (error) {
        if (error?.code === 'UNSUPPORTED_FORMAT') {
          return err(res, 400, 'UNSUPPORTED_FORMAT', String(error.message))
        }
        return err(res, 500, 'TAGS_READ_FAILED', String(error?.message ?? error))
      }
    }
    if (pathname === '/replaygain' && method === 'GET') {
      const config = await settings.read()
      const file = await resolveTrack(params.get('path'), config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const gain = await readReplayGain(file)
      return ok(res, 200, {
        ok: true,
        trackGain: gain.trackGain,
        albumGain: gain.albumGain,
        trackPeak: gain.trackPeak,
        albumPeak: gain.albumPeak,
      })
    }

    // Which lyric sources a file actually has, for the source switcher.
    if (pathname === '/lyrics/sources' && method === 'GET') {
      const config = await settings.read()
      const file = await resolveTrack(params.get('path'), config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const state = await lyricRecords.get(file)
      const sources = await describeLocalSources(file, state, lyricFormatOrderOf(params))
      const resolved = await resolveLocalLyrics(file, {
        lyricState: lyricRecords,
        priority: lyricPriorityOf(params),
      })
      return ok(res, 200, {
        ok: true,
        embedded: sources.embedded,
        local: sources.local,
        online: sources.online,
        active: resolved.source,
        source: state?.source ?? null,
        matchedSource: state?.matched?.source ?? null,
        pureMusic: resolved.pureMusic === true,
        markedPureMusic: state?.markedPureMusic === true,
        noAutoMatch: state?.noAutoMatch === true,
        offsetMs: stats !== undefined ? (await stats.get(file))?.lyricOffsetMs ?? 0 : 0,
      })
    }

    if (pathname === '/tags' && method === 'PUT') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const file = await resolveTrack(body?.path, config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      try {
        const result = await writeTags(
          file,
          body?.tags,
          typeof body?.coverUrl === 'string' ? body.coverUrl : '',
        )
        return ok(res, 200, { ok: true, format: result.format, tags: result.tags })
      } catch (error) {
        const code = error?.code
        if (
          code === 'UNSUPPORTED_FORMAT' ||
          code === 'INVALID_TAGS' ||
          code === 'INVALID_COVER'
        ) {
          return err(res, 400, code, String(error.message))
        }
        return err(res, 500, 'TAGS_WRITE_FAILED', String(error?.message ?? error))
      }
    }

    // Multi-source online metadata lookup (NetEase / QQ / iTunes / MusicBrainz).
    if (pathname === '/lyric-match/sources' && method === 'GET') {
      return ok(res, 200, { ok: true, sources: lyricMatch.sources() })
    }

    if (pathname === '/lyric-match/search' && method === 'GET') {
      const source = (params.get('source') || '').trim()
      const query = (params.get('q') || '').trim()
      const target = {
        title: (params.get('title') || '').trim(),
        artist: (params.get('artist') || '').trim(),
        album: (params.get('album') || '').trim(),
        durationMs: Number(params.get('duration')) > 0 ? Number(params.get('duration')) * 1000 : 0,
      }
      const result = await lyricMatch.search({ source, query, target })
      return ok(res, 200, { ok: true, ...result })
    }

    if (pathname === '/lyric-match/preview' && method === 'GET') {
      const source = (params.get('source') || '').trim()
      const id = (params.get('id') || '').trim()
      if (source === '' || id === '') return err(res, 400, 'BAD_REQUEST', '缺少 source / id')
      try {
        const preview = await lyricMatch.preview({ source, id, platform: (params.get('platform') || 'ncm') })
        return ok(res, 200, { ok: true, ...preview })
      } catch (error) {
        return err(res, 502, 'PREVIEW_FAILED', error instanceof Error ? error.message : '歌词预览失败')
      }
    }

  return false
}
