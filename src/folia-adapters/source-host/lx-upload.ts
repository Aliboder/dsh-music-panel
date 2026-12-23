/**
 * Folia 用对话框取文件路径。DSH 客户端只交选中文件的内容，绝不让 HTTP 参数成为 Host 路径。
 * 仅对洛雪入口替换 node:fs。同步读只用于入口自带的 sandbox.cjs。
 */
import { randomUUID } from 'node:crypto'
export { readFileSync } from 'fs'

const uploads = new Map<string, string>()
export async function withUpload<T>(name: string, content: string, run: (file: string) => Promise<T>) {
  const file = randomUUID() + '/' + name.replace(/^.*[\\/]/, '').slice(-120)
  uploads.set(file, content)
  try { return await run(file) } finally { uploads.delete(file) }
}

function read(file: string) {
  const text = uploads.get(file)
  if (text === undefined) throw new Error('No selected file')
  return text
}

export const promises = {
  async stat(file: string) { return { size: Buffer.byteLength(read(file)) } },
  async readFile(file: string) { return read(file) },
}
