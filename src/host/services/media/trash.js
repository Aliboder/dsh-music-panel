/**
 * Recoverable "trash" for tracks removed from the library.
 *
 * Every moved file gets a `.info.json` sidecar with its original absolute path,
 * so the UI can offer a real restore instead of a permanent delete.
 *
 * @module dsh-music-panel/trash
 */

import { constants, copyFile, link, lstat, mkdir, readdir, readFile, rename, rmdir, stat, unlink, writeFile } from 'node:fs/promises'
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { createHash, randomBytes } from 'node:crypto'

const SIDECAR = '.info.json'

function entryError(message, code) {
  const error = new Error(message)
  error.code = code
  return error
}

function stripPrefix(name) {
  return name.replace(/^[0-9a-z]+-[0-9a-z]{1,8}-/, '')
}

// An approval applies only to the original files listed at confirmation time.
// Include legacy files with missing sidecars. A read failure is not an empty bin.
export async function trashSummary(dir) {
  let entries
  try {
    if (!(await lstat(dir)).isDirectory()) throw entryError('回收站目录异常', 'BAD_TRASH')
    entries = await readdir(dir, { withFileTypes: true })
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    entries = []
  }
  if (entries.some(entry => !entry.isFile())) throw entryError('回收站含异常条目，请先检查文件', 'BAD_TRASH')
  const names = entries.map(entry => entry.name).sort()
  const count = names.filter(name => !name.endsWith(SIDECAR)).length
  const revision = createHash('sha256').update(JSON.stringify(names)).digest('hex')
  return { count, revision, names }
}

export async function emptyTrash(dir, confirmTrash) {
  const { count, revision, names } = await trashSummary(dir)
  if (count && revision !== confirmTrash) {
    throw entryError('回收站有未确认删除的音乐原文件，请先恢复或重新确认', 'TRASH_CONFIRM_REQUIRED')
  }
  // Never recursively remove files arriving after the check. Keep metadata
  // until the corresponding audio was successfully removed.
  for (const name of names) if (!name.endsWith(SIDECAR)) await unlink(join(dir, name))
  for (const name of names) if (name.endsWith(SIDECAR)) await unlink(join(dir, name))
  await rmdir(dir)
}

async function exists(path) {
  try {
    await stat(path)
    return true
  } catch {
    return false
  }
}

// 只缩短生成的文件名。Windows 的单段上限按 UTF-16 计，常用 Unix 文件系统按字节计。
// 预留编号、扩展名和恢复记录的空间，按完整码点截断。原名仍保存在恢复记录中。
function fitStem(stem, reserved) {
  const size = process.platform === 'win32' ? value => value.length : value => Buffer.byteLength(value)
  let room = 255 - size(reserved)
  if (size(stem) <= room) return stem
  let result = ''
  for (const point of stem) {
    room -= size(point)
    if (room < 0) break
    result += point
  }
  return result
}

/** Find a free restore target, keeping the original name when possible. */
async function freeTarget(path) {
  if (!(await exists(path))) return path
  const extension = extname(path)
  const stem = basename(path, extension)
  let index = 1
  for (;;) {
    const suffix = index === 1 ? ` (restored)${extension}` : ` (restored ${index})${extension}`
    const candidate = join(dirname(path), fitStem(stem, suffix) + suffix)
    if (!(await exists(candidate))) return candidate
    index += 1
  }
}

/**
 * @param {{ dir: string, getRoots?: () => Promise<string[]> }} options
 */
export function createTrash({ dir, getRoots }) {
  async function moveIn(file, originalPath) {
    if (!isAbsolute(originalPath)) throw entryError('缺少原文件路径', 'NO_PATH')
    await mkdir(dir, { recursive: true })
    const prefix = `${Date.now().toString(36)}-${randomBytes(3).toString('hex')}-`
    const extension = extname(file)
    const stem = fitStem(basename(file, extension), prefix + extension + SIDECAR)
    const target = join(dir, prefix + stem + extension)
    // If the recovery record cannot be saved, leave the original untouched.
    await writeFile(target + SIDECAR, JSON.stringify({
      path: originalPath, name: basename(file), at: Date.now(),
    }), { flag: 'wx' })
    try {
      try {
        await rename(file, target)
      } catch (error) {
        if (error.code !== 'EXDEV') throw error
        await copyFile(file, target, constants.COPYFILE_EXCL)
        await unlink(file)
      }
    } catch (error) {
      if (!(await exists(target))) await unlink(target + SIDECAR).catch(() => {})
      throw error
    }
    return target
  }

  async function list() {
    let names
    try {
      names = await readdir(dir)
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
      return []
    }
    const entries = []
    for (const name of names) {
      if (name.endsWith(SIDECAR)) continue
      const file = join(dir, name)
      let info
      try {
        info = await stat(file)
      } catch {
        continue
      }
      if (!info.isFile()) continue
      let meta = {}
      try {
        meta = JSON.parse(await readFile(`${file}${SIDECAR}`, 'utf8'))
      } catch {
        meta = {}
      }
      entries.push({
        id: name,
        name: typeof meta?.name === 'string' && meta.name !== '' ? meta.name : stripPrefix(name),
        size: info.size,
        mtime: Number.isFinite(meta?.at) ? meta.at : info.mtimeMs,
        originalPath: typeof meta?.path === 'string' ? meta.path : '',
      })
    }
    entries.sort((left, right) => right.mtime - left.mtime)
    return entries
  }

  async function restore(id) {
    if (typeof id !== 'string' || id === '' || id === '.' || id === '..' || /[\\/]/.test(id) || id.endsWith(SIDECAR)) {
      throw entryError('非法的回收站条目', 'BAD_ID')
    }
    const file = join(dir, id)
    let info
    try {
      info = await lstat(file)
    } catch {
      throw entryError('回收站里没有这个文件', 'NOT_FOUND')
    }
    if (!info.isFile()) throw entryError('不是文件', 'BAD_ID')

    let meta = {}
    try {
      meta = JSON.parse(await readFile(`${file}${SIDECAR}`, 'utf8'))
    } catch {
      meta = {}
    }
    const original = typeof meta?.path === 'string' ? meta.path : ''
    if (original === '' || !isAbsolute(original)) {
      throw entryError('这个条目的原路径未知，无法还原', 'NO_PATH')
    }

    if (typeof getRoots === 'function') {
      const roots = await getRoots()
      const absolute = resolve(original)
      const inside = (Array.isArray(roots) ? roots : []).some((root) => {
        const rel = relative(resolve(root), absolute)
        return rel !== '' && rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel)
      })
      if (!inside) throw entryError('请先在音乐库设置中重新添加原目录', 'OUTSIDE_ROOT')
    }
    const target = await freeTarget(original)
    await mkdir(dirname(target), { recursive: true })
    // rename() can overwrite a file created between freeTarget and the
    // operation. Both link and exclusive copy refuse an occupied target.
    try {
      await link(file, target)
    } catch (error) {
      if (error.code === 'EEXIST') throw error
      await copyFile(file, target, constants.COPYFILE_EXCL)
    }
    await unlink(file)
    await unlink(`${file}${SIDECAR}`).catch(() => {})
    return { path: target }
  }

  return { dir, moveIn, list, restore }
}
