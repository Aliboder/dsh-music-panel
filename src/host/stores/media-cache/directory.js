import { lstat, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { VERSION } from './util.js'

// 与 Folia 按模组分配缓存目录一样，只在插件自己的子目录中放置资源和版本记录。
export const CUSTOM_CACHE_FOLDER = 'dsh-music-panel-cache'
const OWNER = 'dsh-music-panel'

async function fileInfo(path) {
  try {
    return await lstat(path)
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

function conflict() {
  return Object.assign(new Error('缓存子目录已被占用，请选择其他目录'), { code: 'CACHE_DIR_CONFLICT' })
}

// 预览导入时只检查。不能将同名的已有目录、文件或目录联接接管成插件缓存。
export async function checkCacheFolder(root, provider) {
  const info = await fileInfo(root)
  if (!info) return false
  if (!info.isDirectory() || info.isSymbolicLink()) throw conflict()
  const marker = join(root, 'version.json')
  const file = await fileInfo(marker)
  if (!file && (await readdir(root)).length === 0) return false
  if (!file?.isFile() || file.size > 1024) throw conflict()
  const saved = await readFile(marker, 'utf8').then(JSON.parse).catch(() => null)
  if (saved?.owner !== OWNER || saved.v !== VERSION) throw conflict()
  for (const category of ['audio', 'cover']) {
    const folder = await fileInfo(join(root, category))
    if (folder && (!folder.isDirectory() || folder.isSymbolicLink())) throw conflict()
    if (folder && provider) {
      const source = await fileInfo(join(root, category, provider))
      if (source && (!source.isDirectory() || source.isSymbolicLink())) throw conflict()
    }
  }
  return true
}

export async function assertCacheFolder(root, provider) {
  if (!await checkCacheFolder(root, provider)) throw conflict()
}

export async function prepareCacheFolder(root) {
  await mkdir(root, { recursive: true })
  if (await checkCacheFolder(root)) return
  await writeFile(join(root, 'version.json'), JSON.stringify({ owner: OWNER, v: VERSION }), { flag: 'wx' })
}
