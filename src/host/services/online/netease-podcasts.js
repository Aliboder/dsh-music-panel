/**
 * NetEase podcast/radio read model.
 *
 * NetEase exposes public podcast channels and programs through its DJ-radio endpoints. The
 * upstream Folia source has no podcast capability, so this is a plugin-side read-only adapter.
 * It uses the same embedded NetEase API package as the NetEase source; a stored account cookie
 * is passed through for paid / VIP programs, while guest recommendations and free episodes work
 * without one.
 *
 * Episode audio is addressed through the program's mainTrackId: /online/stream with provider
 * 'netease' and id mainTrackId resolves it through the normal player path.
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
let api = null

function neteaseApi() {
  if (api === null) {
    api = require('@neteasecloudmusicapienhanced/api')
  }
  return api
}

function bodyOf(result) {
  if (result && typeof result === 'object' && result.body && typeof result.body === 'object') return result.body
  return result || {}
}

function codeOk(body) {
  return body && (body.code === 200 || body.code === '200')
}

function https(url) {
  return typeof url === 'string' ? url.replace(/^http:/, 'https:') : ''
}

function channelOf(raw) {
  const channel = raw && typeof raw === 'object' ? raw : {}
  return {
    id: String(channel.id || ''),
    name: String(channel.name || ''),
    cover: https(channel.picUrl || channel.intervenePicUrl || ''),
    description: String(channel.desc || channel.description || ''),
    host: String(channel.dj?.nickname || channel.dj?.brand || ''),
    category: String(channel.category || ''),
    programCount: Number(channel.programCount) || 0,
    subscriberCount: Number(channel.subCount) || 0,
    feeType: Number(channel.radioFeeType) || 0,
  }
}

function programOf(raw, channel) {
  const program = raw && typeof raw === 'object' ? raw : {}
  const song = program.mainSong && typeof program.mainSong === 'object' ? program.mainSong : {}
  const fee = Number(song.fee) || 0
  const durationMs = Number(program.duration) || Number(song.duration) || 0
  const radio = program.radio && typeof program.radio === 'object' ? program.radio : {}
  return {
    id: String(program.id || program.programId || ''),
    mainTrackId: String(program.mainTrackId || song.id || ''),
    title: String(song.name || program.name || ''),
    cover: https(program.coverUrl || radio.picUrl || song.album?.picUrl || program.blurCoverUrl || channel?.cover || ''),
    channelId: String(radio.id || program.radioId || channel?.id || ''),
    channelName: String(radio.name || channel?.name || ''),
    durationSec: Math.max(0, Math.round(durationMs / 1000)),
    description: (Array.isArray(program.programDesc) ? program.programDesc : [])
      .map(part => String(part?.content || ''))
      .filter(Boolean)
      .join('\n'),
    publishedAt: Number(program.publishTime || program.createTime) || 0,
    serialNum: Number(program.serialNum) || 0,
    playCount: Number(program.playCount) || 0,
    fee,
    paid: fee > 0,
  }
}

export async function recommendPodcasts(cookie, limit = 30) {
  const body = bodyOf(await neteaseApi().dj_recommend({ cookie: cookie || '' }))
  if (!codeOk(body)) throw new Error('网易云播客推荐失败 (code ' + String(body.code || 'unknown') + ')')
  const list = Array.isArray(body.djRadios) ? body.djRadios : []
  return list.slice(0, Math.max(1, Math.min(60, Number(limit) || 30))).map(channelOf)
}

export async function searchPodcasts(cookie, keyword, limit = 20, offset = 0) {
  const query = String(keyword || '').trim()
  if (query === '') return { channels: [], hasMore: false, nextOffset: 0, total: 0 }
  const body = bodyOf(await neteaseApi().cloudsearch({
    cookie: cookie || '',
    keywords: query,
    type: 1009,
    limit: Math.max(1, Math.min(30, Number(limit) || 20)),
    offset: Math.max(0, Number(offset) || 0),
  }))
  if (!codeOk(body)) throw new Error('网易云播客搜索失败 (code ' + String(body.code || 'unknown') + ')')
  const result = body.result && typeof body.result === 'object' ? body.result : {}
  const list = Array.isArray(result.djRadios) ? result.djRadios : []
  const total = Number(result.djRadiosCount) || list.length
  const nextOffset = Math.max(0, Number(offset) || 0) + list.length
  return {
    channels: list.map(channelOf),
    total,
    hasMore: nextOffset < total,
    nextOffset,
  }
}

export async function channelPrograms(cookie, channelId, limit = 30, offset = 0) {
  const id = String(channelId || '').trim()
  if (id === '') return { programs: [], hasMore: false, nextOffset: 0, total: 0 }
  const body = bodyOf(await neteaseApi().dj_program({
    cookie: cookie || '',
    rid: id,
    limit: Math.max(1, Math.min(100, Number(limit) || 30)),
    offset: Math.max(0, Number(offset) || 0),
  }))
  if (!codeOk(body)) throw new Error('网易云播客节目读取失败 (code ' + String(body.code || 'unknown') + ')')
  const list = Array.isArray(body.programs) ? body.programs : []
  const total = Number(body.count) || list.length
  const nextOffset = Math.max(0, Number(offset) || 0) + list.length
  return {
    programs: list.map(program => programOf(program)),
    total,
    hasMore: nextOffset < total,
    nextOffset,
  }
}

export async function podcastProgram(cookie, programId) {
  const id = String(programId || '').trim()
  if (id === '') return null
  const body = bodyOf(await neteaseApi().dj_program_detail({ cookie: cookie || '', id }))
  if (!codeOk(body)) throw new Error('网易云播客节目详情失败 (code ' + String(body.code || 'unknown') + ')')
  const program = body.program && typeof body.program === 'object' ? body.program : null
  return program ? programOf(program) : null
}
