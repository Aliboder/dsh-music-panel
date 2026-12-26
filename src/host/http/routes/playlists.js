/**
 * 播放状态路由：歌单、播放状态、进度、统计与单曲播放记录。
 */
import { stat, realpath, lstat } from 'node:fs/promises'
import { resolve, relative, dirname, isAbsolute, sep } from 'node:path'
import { folderFilter } from '../../services/media/library-scan.js'
import { playlistReferences } from '../../stores/playlists.js'
import { listeningView, scopedOnlinePath } from '../../stores/stats-scope.js'
import { validListeningSample } from '../../stores/stats.js'
import { fail, readJson, sendJson } from '../http.js'

// 只有父目录与根都可达、目标确实不存在时，才允许批量移除引用。
export async function confirmedMissing(config, paths) {
  const ignored = folderFilter(config)
  const hidden = new Set([...(config.hiddenRoots || []), ...(config.hiddenTracks || [])].map(p => resolve(p)))
  const roots = config.roots.map(p => resolve(p)).filter(root => !hidden.has(root))
  const inside = (root, path) => {
    const rel = relative(root, path)
    return !isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep)
  }
  const missing = []
  for (const path of paths) {
    if (!isAbsolute(path) || hidden.has(resolve(path)) || ignored(path)) continue
    const root = roots.find(root => inside(root, path))
    if (!root) continue
    try {
      const parent = await realpath(dirname(path))
      if (!inside(await realpath(root), parent) || !(await stat(parent)).isDirectory()) continue
      try { await lstat(path) } catch (e) {
        if (e.code === 'ENOENT' && (await stat(root)).isDirectory()) missing.push(path)
      }
    } catch { /* 无权限、目录离线或路径不明确，保留引用 */ }
  }
  return missing
}

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handlePlaylistsRoutes(ctx, req, res, route) {
  const { settings, resolveTrack, playlists, stats, playback, online } = ctx
  const { pathname, method, params } = route
    if (pathname === '/playlists' && method === 'GET') {
      return ok(res, 200, { ok: true, playlists: await playlists.list() })
    }
    if (pathname === '/playlists' && method === 'POST') {
      let body
      try {
        body = await readJson(req, 8 * 1024 * 1024)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      let paths = []
      if (body?.trackPaths !== undefined) {
        paths = body.trackPaths
        if (!Array.isArray(paths) || !paths.length || paths.length > 5000) return err(res, 400, 'LIMIT', '歌单需有 1 至 5000 首歌曲')
        const known = new Set(Object.keys(playlistReferences(body.onlineEntries, paths)))
        if (paths.some(path => !known.has(path))) {
          const current = await ctx.library.scan({ current: true })
          for (const track of current.tracks) known.add(track.path)
        }
        if (paths.some(path => !known.has(path))) return err(res, 409, 'CHANGED', '曲库发生变化，请重新导入')
      }
      const created = await playlists.create(body?.name, paths, body?.onlineEntries, body?.origin)
      if (created === null) return err(res, 400, 'LIMIT', '播放列表数量已达上限')
      return ok(res, 200, { ok: true, playlist: created })
    }

    const playlistMatch = /^\/playlists\/([^/]+)$/.exec(pathname)
    if (playlistMatch !== null) {
      const id = decodeURIComponent(playlistMatch[1])
      if (method === 'PATCH') {
        let body
        try {
          body = await readJson(req, 16 * 1024 * 1024)
        } catch {
          return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
        }
        if (body?.onlyMissing) {
          const old = (await playlists.list()).find(row => row.id === id)
          if (!old || old.updatedAt !== body.expectedUpdatedAt || !Array.isArray(body.remove))
            return err(res, 409, 'CHANGED', '歌单已改变，请重新载入')
          const requested = new Set(body.remove)
          const remove = await confirmedMissing(await settings.read(), old.trackPaths.filter(path => requested.has(path)))
          if (body.onlyMissing === 'preview') return ok(res, 200, { ok: true, remove })
          if (!remove.length) return err(res, 409, 'CHANGED', '未确认文件缺失，已保留歌单记录')
          body = { expectedUpdatedAt: old.updatedAt, remove }
        }
        if (Array.isArray(body?.replacePaths) || Array.isArray(body?.add)) {
          const paths = body.replacePaths || body.add
          if (paths.length > 5000) return err(res, 400, 'LIMIT', '歌单至多 5000 首')
          const known = new Set(Object.keys(playlistReferences(body.onlineEntries, paths)))
          const old = (await playlists.list()).find(row => row.id === id)
          for (const path of old?.trackPaths || []) known.add(path)
          if (paths.some(path => !known.has(path))) {
            for (const track of (await ctx.library.scan({current:true})).tracks) known.add(track.path)
          }
          if (paths.some(path => !known.has(path))) return err(res, 409, 'CHANGED', '曲库发生变化，请重新载入')
        }
        const updated = await playlists.update(id, body !== null && typeof body === 'object' ? body : {})
        if (updated === false) return err(res, 409, 'CHANGED', '歌单内容已变化或超出容量，请重新载入')
        if (updated === null) return err(res, 404, 'NOT_FOUND', '没有这个播放列表')
        return ok(res, 200, { ok: true, playlist: updated })
      }
      if (method === 'DELETE') {
        const removed = await playlists.remove(id)
        if (!removed) return err(res, 404, 'NOT_FOUND', '没有这个播放列表')
        return ok(res, 200, { ok: true })
      }
    }

    if (pathname === '/state' && method === 'GET') {
      const state = playback === undefined ? null : await playback.read()
      return ok(res, 200, { ok: true, state })
    }

    if (pathname === '/state' && method === 'POST') {
      if (playback === undefined) return err(res, 503, 'UNAVAILABLE', '播放状态持久化未启用')
      let body
      // 格式 2 保存一份曲目列表和原顺序行号。限制总字节数，拒绝静默截断。
      try {
        body = await readJson(req, 16 * 1024 * 1024)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      if (body?.compact === true && playback.sync) {
        const result = await playback.sync(body)
        if (!result) return err(res, 400, 'BAD_STATE', '播放状态格式不正确')
        return ok(res, 200, { ok: true, ...result })
      }
      const state = await playback.write(body)
      if (state === null) return err(res, 400, 'BAD_STATE', '播放状态格式不正确')
      return ok(res, 200, { ok: true, state })
    }

    if (pathname === '/playback' && method === 'POST') {
      if (stats === undefined) return err(res, 503, 'UNAVAILABLE', '统计未启用')
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const file = await resolveTrack(body?.path, config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const seconds = Number(body?.seconds)
      if (!Number.isFinite(seconds) || seconds <= 0) {
        return err(res, 400, 'BAD_SECONDS', 'seconds 必须是正数')
      }
      const entry = await stats.addPlayTime(file, seconds)
      if (entry === null) return err(res, 400, 'BAD_SECONDS', 'seconds 必须是正数')
      if (body?.positionSec !== undefined) {
        await stats.setPosition(file, body.positionSec)
      }
      return ok(res, 200, {
        ok: true,
        path: file,
        playSeconds: entry.playSeconds,
        plays: entry.plays,
      })
    }

    if (pathname === '/position' && method === 'GET') {
      if (stats === undefined) return ok(res, 200, { ok: true, lastPositionSec: null })
      const config = await settings.read()
      const file = await resolveTrack(params.get('path'), config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const entry = await stats.get(file)
      return ok(res, 200, { ok: true, path: file, lastPositionSec: entry === null ? null : entry.lastPositionSec })
    }

    if (pathname === '/position' && method === 'POST') {
      if (stats === undefined) return err(res, 503, 'UNAVAILABLE', '统计未启用')
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const file = await resolveTrack(body?.path, config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const entry = await stats.setPosition(file, body?.seconds)
      if (entry === null) return err(res, 400, 'BAD_POSITION', 'seconds 必须是非负数')
      return ok(res, 200, { ok: true, path: file, lastPositionSec: entry.lastPositionSec })
    }

    if (pathname === '/stats' && method === 'GET') {
      if (stats === undefined || typeof stats.summarize !== 'function') {
        return ok(res, 200, { ok: true, range: 'all', tracks: {} })
      }
      const requested = String(params.get('range') || 'all')
      const range = ['week', 'month', 'year'].includes(requested) ? requested : 'all'
      const source = params.get('source') || 'all'
      if (!/^(?:legacy:)?[a-zA-Z0-9_-]{1,64}$/.test(source)) return err(res, 400, 'BAD_SOURCE', '无效的统计来源')
      const scopes = source === 'local' || source.startsWith('legacy:')
        ? new Map() : await online.listeningScopes(source === 'all' ? undefined : source)
      const view = listeningView(source, scopes)
      const tracks = await stats.summarize(range, view)
      const activity = stats.activity ? await stats.activity(range, params.get('offset'), view) : {}
      return ok(res, 200, { ok: true, range, source, tracks, legacySources: [...view.legacySources], ...activity })
    }

    if (pathname === '/stats/listen' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      if (!validListeningSample(body)) return err(res, 400, 'BAD_SAMPLE', '无效的收听进度')
      let path
      if (body.onlineProvider || body.onlineId) {
        // 只用平台和歌曲 ID 定位，封面由统计仓库校验。不要把在线键交给文件系统。
        const { onlineProvider, onlineId } = body
        if (typeof onlineProvider !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(onlineProvider)
          || typeof onlineId !== 'string' || !onlineId.trim() || onlineId.length > 512
          || /[\x00-\x1f]|:\/\//.test(onlineId)) {
          return err(res, 400, 'BAD_SONG', '无效的在线歌曲标识')
        }
        const scope = (await online.listeningScopes(onlineProvider)).get(onlineProvider)
        if (!scope || (body.statsScope !== undefined && body.statsScope !== scope)) {
          return err(res, 409, 'STALE_ACCOUNT', '统计账号已变化或尚未就绪')
        }
        path = scopedOnlinePath(scope, 'online:' + onlineProvider + ':' + onlineId)
      } else {
        path = await resolveTrack(body.path, (await settings.read()).roots)
        if (path === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      }
      if (!await stats.listen(path, body)) return err(res, 400, 'BAD_SAMPLE', '无效的收听进度')
      return ok(res, 200, { ok: true })
    }

    if (pathname === '/play' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const config = await settings.read()
      const file = await resolveTrack(body?.path, config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      const entry = await stats.recordPlay(file)
      return ok(res, 200, { ok: true, plays: entry.plays })
    }
  return false
}
