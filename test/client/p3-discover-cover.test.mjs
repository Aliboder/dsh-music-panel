/**
 * 推荐页动态卡片封面：缓存键绑定内容身份（专辑 → 歌曲 → 远端 URL 指纹），
 * 不再把所有每日推荐/私人 FM/猜你喜欢钉在同一个固定 key 上。
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadFragments } from './helpers/fragment.mjs'

const plain = (value) => JSON.parse(JSON.stringify(value))
const ctx = loadFragments(
  [
    'src/client/services/api/online-shape.js',
    'src/client/panel-v3/model/tracks.js',
    'src/client/panel-v3/pages/online-discover.js',
  ],
  { API: '/music/', t: (key) => key },
)

// 1) p3DiscoverCardCover：专辑优先，其次歌曲自身，最后回退固定键
assert.deepEqual(plain(ctx.p3DiscoverCardCover({ id: 's1', albumDetail: { id: 'mid-1' }, albumId: 'mid-x' }, 'daily')), { id: 'mid-1', kind: 'album' })
assert.deepEqual(plain(ctx.p3DiscoverCardCover({ id: 's2', albumId: 'mid-2' }, 'daily')), { id: 'mid-2', kind: 'album' })
assert.deepEqual(plain(ctx.p3DiscoverCardCover({ id: 's3', albumDetail: null, albumId: '' }, 'daily')), { id: 's3', kind: 'song' })
assert.deepEqual(plain(ctx.p3DiscoverCardCover({ onlineId: 'song-4' }, 'fm')), { id: 'song-4', kind: 'song' })
assert.deepEqual(plain(ctx.p3DiscoverCardCover({}, 'daily')), { id: 'daily', kind: 'playlist' })
assert.deepEqual(plain(ctx.p3DiscoverCardCover(null, 'fm')), { id: 'fm', kind: 'playlist' })

// 2) 远端 URL 指纹：稳定、随 URL 变化、只含安全字符
const urlA = 'https://y.gtimg.cn/music/photo_new/T002R300x300M000001.jpg'
const urlB = 'https://y.gtimg.cn/music/photo_new/T002R300x300M000002.jpg'
const keyA = ctx.p3CoverUrlContentId(urlA)
assert.equal(ctx.p3DiscoverCardCover({ coverUrl: urlA }, 'fm').id, keyA)
assert.notEqual(ctx.p3DiscoverCardCover({ coverUrl: urlB }, 'fm').id, keyA)
assert.match(keyA, /^u[a-z0-9]+$/)
assert.equal(ctx.p3CoverUrlContentId(urlA), keyA, '同一张远端图复用同一个键')
assert.notEqual(ctx.p3CoverUrlContentId(urlB), keyA, '换推荐图就换键')
assert.equal(ctx.p3CoverUrlContentId(''), '')

// 3) p3OnlineCover：调用方可指定封面真实身份；未指定时保持旧行为
assert.equal(
  ctx.p3OnlineCover({ coverUrl: 'https://img.test/a.jpg', coverId: 'mid-1', coverKind: 'album' }, 'qq', 'playlist'),
  '/music/online/cover?provider=qq&id=mid-1&kind=album&url=' + encodeURIComponent('https://img.test/a.jpg'),
)
assert.equal(
  ctx.p3OnlineCover({ coverUrl: 'https://img.test/a.jpg', id: 'abc' }, 'qq', 'playlist'),
  '/music/online/cover?provider=qq&id=abc&kind=playlist&url=' + encodeURIComponent('https://img.test/a.jpg'),
  '没有 coverId/coverKind 的调用方行为不变',
)
assert.equal(ctx.p3OnlineCover({ coverUrl: 'https://img.test/a.jpg', albumId: 'al-1' }, 'netease', 'song'),
  '/music/online/cover?provider=netease&id=al-1&kind=song&url=' + encodeURIComponent('https://img.test/a.jpg'))
assert.equal(
  ctx.p3OnlineCover({ coverUrl: 'data:image/svg+xml;base64,abc', coverId: 'x', coverKind: 'album' }, 'qishui', 'playlist'),
  'data:image/svg+xml;base64,abc',
  'data:/blob: 内联封面仍然直通',
)
assert.equal(ctx.p3OnlineCover({ coverUrl: 'https://img.test/a.jpg', coverId: '', coverKind: '' }, 'qq', ''), '/music/online/cover?provider=qq&id=&url=' + encodeURIComponent('https://img.test/a.jpg'))

// 4) 猜你喜欢电台卡：动态封面按 URL 内容身份缓存；普通歌单/专辑卡保持原键
{
  const cover = 'https://img.test/guess-1.jpg'
  const radio = ctx.p3RadioCardOfCollection({
    id: 'station-guess-you-like',
    source: 'qq',
    name: '猜你喜欢',
    type: 'radio',
    cover,
    description: '为你推荐',
    personalFm: { mode: 'DEFAULT', scene: null, station: 'guess-you-like' },
  }, 'qq')
  assert.equal(radio.key, 'collection:qq:station-guess-you-like')
  assert.equal(radio.kind, 'radio')
  assert.equal(radio.coverId, ctx.p3CoverUrlContentId(cover))
  assert.equal(radio.coverKind, 'radio')
  assert.equal(radio.collection.personalFm.station, 'guess-you-like')

  const playlist = ctx.p3RadioCardOfCollection({ id: 'p1', source: 'qq', name: '歌单', type: 'playlist', cover: 'https://img.test/p1.jpg' }, 'qq')
  assert.equal(playlist.key, 'collection:qq:p1')
  assert.equal(playlist.coverId, playlist.key, '普通歌单仍按自身资源键缓存')
  assert.equal(playlist.coverKind, 'playlist')
  assert.equal(playlist.kind, 'playlist')

  const album = ctx.p3RadioCardOfCollection({ id: 'a1', source: 'qq', name: '专辑', type: 'album', cover: 'https://img.test/a1.jpg' }, 'qq')
  assert.equal(album.kind, 'album')
  assert.equal(album.coverId, album.key)
  assert.equal(album.coverKind, 'playlist')
}

// 5) 源码接线：推荐页卡片写入/渲染封面身份，电台播放状态与界面入口
{
  const page = readFileSync(join('src', 'client', 'panel-v3', 'pages', 'online-discover.js'), 'utf8')
  assert.match(page, /coverId: fmCover\.id,\s*\n\s*coverKind: fmCover\.kind/)
  assert.match(page, /coverId: dailyCover\.id,\s*\n\s*coverKind: dailyCover\.kind/)
  assert.match(page, /coverItem = \{ coverUrl: card\.cover, coverId: card\.coverId, coverKind: card\.coverKind \}/)
  assert.match(page, /p3OnlineCover\(coverItem, source, 'playlist'\)/)
  assert.match(page, /radioState\.active === true && radioState\.source === source && radioState\.key === card\.key/)
  assert.match(page, /currentTrack !== null && String\(currentTrack\.coverUrl \|\| ''\) !== ''/)
  assert.match(page, /p3DiscoverCardCover\(currentTrack, card\.key\)/)
  assert.match(page, /t\('p3\.radioNowPlaying'\)/)
  assert.match(page, /t\('p3\.radioTitle', \{ name: radioState\.name \|\| t\('p3\.personalFm'\) \}\)/)
  assert.match(page, /t\('p3\.radioQueued', \{ n: radioState\.queued \}\)/)
  assert.match(page, /p3RadioMore\(\)/)
  assert.match(page, /p3RadioStartSession\(\{/)
  assert.match(page, /key: radioCard\.key, name: radioCard\.name/)
}

console.log('p3-discover-cover.test.mjs ok')
