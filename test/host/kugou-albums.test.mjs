/**
 * 酷狗收藏专辑（library@1.getUserAlbums → /online/user-albums）的映射测试。
 *
 * 线上回归：myAlbums 用了 albumCardOf 但没从 dto 导入，路由 502「加载失败」。
 * 这里用假定义把映射、分页字段与参数传递固定住。
 */
import assert from 'node:assert/strict'
import { resetKugouFolia, useKugouFoliaForTests } from '../../src/host/providers/sources/kugou-folia/instance.js'
import { myAlbums } from '../../src/host/providers/sources/kugou-folia/library.js'

const calls = []
const albums = [
  { id: 'al-1', name: 'Album One', coverUrl: 'https://example.com/c.jpg', trackCount: 12, artists: [{ name: 'Singer' }] },
  { id: 'al-2', name: 'Album Two', coverUrl: '', trackCount: 3 },
]
useKugouFoliaForTests({
  capabilities: {
    'library@1': {
      getUserPlaylists: async () => ({ items: [] }),
      getUserAlbums: async (userId, limit, offset) => {
        calls.push({ userId, limit, offset })
        return { items: albums, total: 32, hasMore: true, nextOffset: offset + albums.length }
      },
    },
  },
})

const page = await myAlbums('kugouLite', '', {}, { limit: 5, offset: 10 })
assert.equal(calls.length, 1, 'reads one page')
assert.equal(calls[0].limit, 5, 'passes the page size through')
assert.equal(calls[0].offset, 10, 'passes the offset through')
assert.equal(page.items.length, 2, 'maps every album row')
assert.equal(page.items[0].id, 'al-1')
assert.equal(page.items[0].name, 'Album One', 'album name survives the card mapping')
assert.equal(page.items[0].cover, 'https://example.com/c.jpg', 'cover survives the card mapping')
assert.equal(page.total, 32)
assert.equal(page.hasMore, true)
assert.equal(page.nextOffset, 12, 'next offset follows the upstream page')
resetKugouFolia()
console.log('kugou-albums.test ok')
