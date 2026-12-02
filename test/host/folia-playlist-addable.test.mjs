/** Folia 的歌单可写规则：无 canAddToPlaylist 时默认全部可写；有规则时逐行判断。 */
import assert from 'node:assert/strict'
import { playlistRowOf } from '../../src/host/providers/sources/folia-bridge/dto.js'

const texts = { resolveText: (value) => String(value ?? '') }
const row = (item, canAdd) => playlistRowOf(item, 'netease', texts, canAdd)

assert.equal(row({ id: '1', name: '我的歌单' }).addable, true, 'NetEase has no ownership rule, as in Folia: every playlist is offerable')
assert.equal(row({ id: '2', name: '我喜欢的音乐', isLiked: true }).addable, false, 'the liked list is a heart row, not a playlist target')
assert.equal(row({ id: '3', name: '收藏的歌单', isOwned: false }).addable, false, 'an explicitly non-owned row is not offered')
assert.equal(row({ id: '4', name: '自建', isOwned: true }).addable, true)
assert.equal(row({ id: '5', name: '收藏', isOwned: true }, (item) => item.isOwned === true).addable, true, 'a provider rule decides when present')
assert.equal(row({ id: '6', name: '收藏' }, () => false).addable, false, 'a provider rule can refuse rows without ownership data')
console.log('folia-playlist-addable.test.mjs ok')
