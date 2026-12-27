/**
 * 插件静态资源：歌词样式缩略图、调谐像素字库与 icu-folia 词典。
 *
 * 命中时返回 true，未命中返回 false，交给后续路由。
 */
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { fail } from '../http.js'

function failAndReport(res, ...args) { fail(res, ...args); return true }

export async function handleAssetRoutes(req, res, route) {
  const pathname = route.pathname
  const method = route.method
    // Lyric style thumbnails shipped with the plugin. The ids are the
    // renderer ids, so the client asks for exactly the style it draws.
    if (pathname.startsWith('/assets/lyric-style-thumbs/') && method === 'GET') {
      const name = pathname.slice('/assets/lyric-style-thumbs/'.length)
      const preview = name === 'placeholder_cover.jpg' || name === 'placeholder_cover-2.jpg'
      if (!preview && !/^[a-z]+\.webp$/.test(name)) {
        return failAndReport(res, 404, 'NOT_FOUND', '资源不存在')
      }
      try {
        const file = await readFile(fileURLToPath(new URL('../../assets/lyric-style-thumbs/' + name, import.meta.url)))
        res.writeHead(200, {
          'content-type': preview ? 'image/jpeg' : 'image/webp',
          'content-length': file.length,
          'cache-control': 'public, max-age=31536000, immutable',
        })
        res.end(file)
          return true
      } catch {
        return failAndReport(res, 404, 'ASSET_MISSING', '歌词样式缩略图缺失，请重新安装插件')
      }
    }

    // Tune's pixel font and icu-folia's jieba/HMM tables are shipped gzipped.
    // Served with Content-Encoding so the browser decodes it transparently.
    const tuneFont = pathname === '/assets/tune/fusion-pixel-10px.fpx'
    if ((tuneFont || pathname.startsWith('/assets/icu-folia/')) && method === 'GET') {
      const name = pathname.slice('/assets/'.length)
      if (!tuneFont && name !== 'icu-folia/dict.json.gz' && name !== 'icu-folia/hmm.json.gz') {
        return failAndReport(res, 404, 'NOT_FOUND', '资源不存在')
      }
      try {
        const file = await readFile(fileURLToPath(new URL('../../assets/' + name + (tuneFont ? '.gz' : ''), import.meta.url)))
        res.writeHead(200, {
          'content-type': tuneFont ? 'application/octet-stream' : 'application/json; charset=utf-8',
          'content-encoding': 'gzip',
          'content-length': file.length,
          'cache-control': 'public, max-age=31536000, immutable',
        })
        res.end(file)
          return true
      } catch {
        return failAndReport(res, 404, 'ASSET_MISSING', (tuneFont ? '调谐字库' : 'icu-folia 数据') + '缺失，请重新安装插件')
      }
    }
  return false
}
