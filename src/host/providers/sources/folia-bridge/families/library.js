/**
 * 歌单与喜欢：我的歌单/专辑、歌单曲目分页、红心读写、歌单增删、订阅。
 *
 * 这一族读多写多，两件事混在一起正说明
 * 它属于同一个能力域：每项仍由 declared 决定挂不挂，缺方法就不出现。
 */
import { MusicError } from '../../../../services/core/errors.js'
import { hasMethod, foliaError } from '../errors.js'
import { albumCardOf, playlistRowOf, songsPageOf } from '../dto.js'

export function applyLibraryFamily(source, ctx) {
  const { declared, state, sourceId, texts, PAGE_SIZE, allPages, rememberCollection, collectionOf, fullSongOf, canAddToPlaylist, currentAccountId, families } = ctx
  const { library, catalog, mutations } = families
  // 与 bridge.js 里的同名工具一致：缺能力时抛带 code 的 MusicError，路由据此回 400。
  const unavailable = (id, what) => {
    throw new MusicError('这个音源不支持 ' + what, { code: 'unavailable', sourceId: id })
  }

  if (declared.userPlaylists) {
    source.myPlaylists = async () => {
      try {
        // 账号 id 先解析好再进 allPages：回调不是 async，翻页时不该每页都问一次登录态。
        const userId = await currentAccountId()
        const answered = await allPages((limit, offset) => library.getUserPlaylists(userId || undefined, limit, offset))
        for (const item of answered.items) rememberCollection(item)
        return answered.items.map((item) => playlistRowOf(item, sourceId, texts, canAddToPlaylist))
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (hasMethod(library, 'getUserAlbums')) {
    source.myAlbums = async (ctx, page = {}) => {
      const limit = Math.max(1, Number(page.limit) || 50)
      const offset = Math.max(0, Number(page.offset) || 0)
      try {
        const answered = await library.getUserAlbums((await currentAccountId()) || undefined, limit, offset)
        const items = Array.isArray(answered?.items) ? answered.items : []
        return {
          items: items.map((item) => albumCardOf(item, sourceId, texts)),
          total: Number(answered?.total) || offset + items.length,
          hasMore: answered?.hasMore === true,
          nextOffset: Number(answered?.nextOffset) || offset + items.length,
        }
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (declared.playlistSongs) {
    source.playlistSongsPage = async (id, ctx, page = {}) => {
      const limit = Number(page.limit) || PAGE_SIZE
      const offset = Number(page.offset) || 0
      const collection = collectionOf(id)
      try {
        let detail = collection
        const needsDetail = collection.name === '' || collection.trackCount === undefined
        // 搜索卡片可以有名称和曲数却没简介。补充资料失败不影响已有歌曲的读取。
        if (hasMethod(catalog, 'getPlaylistDetail') && (needsDetail || (offset === 0 && !collection.description))) {
          try {
            detail = rememberCollection(await catalog.getPlaylistDetail(String(id), collection)) ?? collection
          } catch (error) {
            if (needsDetail) throw error
          }
        }
        const answered = await catalog.getPlaylistTracks(String(id), limit, offset, detail)
        const pageOfSongs = songsPageOf(answered, offset, sourceId, texts)
        return {
          name: detail?.name ? texts.resolveText(detail.name) : '',
          cover: String(detail?.coverUrl ?? ''),
          description: detail?.description ? texts.resolveText(detail.description) : '',
          trackCount: Number(detail?.trackCount) || pageOfSongs.total,
          songs: pageOfSongs.songs,
          hasMore: pageOfSongs.hasMore,
          nextOffset: pageOfSongs.nextOffset,
        }
      } catch (error) { throw foliaError(error, sourceId) }
    }
    source.playlistSongs = async (id, ctx) => {
      const first = await source.playlistSongsPage(id, ctx, { limit: PAGE_SIZE, offset: 0 })
      return { name: first.name, cover: first.cover, trackCount: first.trackCount, songs: first.songs }
    }
  }
  if (declared.likes) {
    source.likedSnapshot = async () => {
      try {
        const answered = await library.getLikedSongIds((await currentAccountId()) || undefined)
        const ids = Array.isArray(answered) ? answered : answered?.ids
        if (!Array.isArray(ids)) throw new Error('喜欢列表缺少歌曲 ID')
        return {
          ids: ids.map((id) => 'online:' + sourceId + ':' + String(id)),
          whole: Array.isArray(answered) || answered.whole === true,
        }
      } catch (error) { throw foliaError(error, sourceId) }
    }
    source.likedIds = async () => (await source.likedSnapshot()).ids
    if (hasMethod(library, 'getLikedSongCount')) {
      source.likedCount = async () => {
        try { return await library.getLikedSongCount((await currentAccountId()) || undefined) }
        catch (error) { throw foliaError(error, sourceId) }
      }
    }
    if (hasMethod(library, 'areSongsLiked')) {
      source.areSongsLiked = async ids => {
        try { return await library.areSongsLiked(ids) }
        catch (error) { throw foliaError(error, sourceId) }
      }
    }
    source.liked = async (id) => {
      if (source.areSongsLiked) return (await source.areSongsLiked([String(id)]))[String(id)] === true
      const ids = await source.likedIds()
      return ids.includes('online:' + sourceId + ':' + String(id))
    }
  }
  if (declared.likeWrite) {
    source.setLiked = async (song, on) => {
      try {
        await mutations.likeSong(fullSongOf(song), on === true)
        return true
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (declared.playlistAdd) {
    source.addToPlaylist = async (song, playlistId) => {
      try {
        const playlist = collectionOf(playlistId)
        if (!playlistRowOf(playlist, sourceId, texts, canAddToPlaylist).addable) throw new Error('该歌单不允许添加歌曲')
        const tracks = (Array.isArray(song) ? song : [song]).map(item => fullSongOf(item))
        await mutations.updatePlaylistTracks('add', playlist, tracks)
        return true
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (hasMethod(mutations, 'createPlaylist')) {
    source.createPlaylist = async (ctx, name) => {
      try {
        const made = await mutations.createPlaylist(String(name ?? ''))
        return made ? playlistRowOf(rememberCollection(made), sourceId, texts, canAddToPlaylist) : null
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (declared.playlistTrackMutations) {
    source.removeFromPlaylist = async (song, playlistId) => {
      try {
        await mutations.updatePlaylistTracks('del', collectionOf(playlistId), [fullSongOf(song)])
        return true
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (hasMethod(catalog, 'getSubscriptionStatus')) {
    source.subscriptionStatus = async (type, id) => {
      try { return (await catalog.getSubscriptionStatus(type, String(id), collectionOf(id))) === true } catch (error) { throw foliaError(error, sourceId) }
    }
  }
  if (hasMethod(mutations, 'subscribePlaylist') || hasMethod(mutations, 'subscribeAlbum')) {
    source.subscribeCollection = async (type, id, subscribed) => {
      try {
        if (type === 'album' && hasMethod(mutations, 'subscribeAlbum')) {
          await mutations.subscribeAlbum(String(id), subscribed === true)
        } else if (type === 'playlist' && hasMethod(mutations, 'subscribePlaylist')) {
          await mutations.subscribePlaylist(collectionOf(id), subscribed === true)
        } else {
          unavailable(sourceId, '订阅')
        }
        return true
      } catch (error) { throw foliaError(error, sourceId) }
    }
  }
}
