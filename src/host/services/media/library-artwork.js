/** 用户明确应用的曲库图片。与文件标签分离，图片内容相同只存一份。 */
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { isAllowedCoverUrl } from '../../http/url-safety.js'
import { downloadCover, MAX_COVER_BYTES } from './cover-fetch.js'

export const isArtworkId = id => typeof id === 'string' && /^[a-f0-9]{64}$/.test(id)

export function createLibraryArtwork(dir) {
  const root = dir && join(dir, 'library-artwork')
  const writes = new Set()
  async function save(input) {
    if (!root) throw Error('曲库不可写')
    let buffer
    if (typeof input?.url === 'string' && isAllowedCoverUrl(input.url)) {
      buffer = (await downloadCover(input.url, { trustedRedirectsOnly: true })).buffer
    } else if (typeof input?.image === 'string') {
      buffer = Buffer.from(input.image, 'base64')
    }
    if (!buffer?.length || buffer.length > MAX_COVER_BYTES) throw Error('封面无效或超过 8 MB')
    const { default: sharp } = await import('sharp')
    const image = sharp(buffer, { limitInputPixels: 40000000 })
    const { format } = await image.metadata()
    if (!['jpeg', 'png', 'webp', 'avif', 'heif'].includes(format)) throw Error('不支持的图片格式')
    const data = await image.rotate().resize(1200, 1200, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 90 }).toBuffer()
    const id = createHash('sha256').update(data).digest('hex')
    await mkdir(root, { recursive: true })
    await writeFile(join(root, id + '.webp'), data, { flag: 'wx' }).catch(error => {
      if (error.code !== 'EEXIST') throw error
    })
    return id
  }
  return {
    async save(input) {
      const job = save(input)
      writes.add(job)
      try { return await job } finally { writes.delete(job) }
    },
    async read(id) {
      return root && isArtworkId(id) ? readFile(join(root, id + '.webp')).catch(() => null) : null
    },
    idle: () => Promise.allSettled([...writes]),
  }
}
