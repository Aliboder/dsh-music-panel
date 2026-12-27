// 替身上游：src/services/temperaLayerImages.ts
// 原版图片池在编辑中即可导出、删除草稿。DSH 等设置提交时才将文件和引用一起写入。
declare const studioHost: {
  readImage: (id: string) => Promise<StoredTemperaLayerImage | null>
  validateImage: (blob: Blob) => Promise<void>
}
interface StoredTemperaLayerImage { id: string; name: string; blob: Blob; mimeType: string }
const drafts = new Map<string, StoredTemperaLayerImage>()
export const draftImage = (id: string) => drafts.get(id)
export const isSupportedTemperaLayerImageFile = (file: File) => file.type.startsWith('image/')
export async function prepareTemperaLayerImage(file: File) {
  await studioHost.validateImage(file)
  return { id: 'tempera-' + crypto.randomUUID(), name: file.name, blob: file, mimeType: file.type }
}
export async function saveTemperaLayerImage(image: StoredTemperaLayerImage) { drafts.set(image.id, image) }
export async function getTemperaLayerImage(id: string) { return drafts.get(id) ?? studioHost.readImage(id) }
export async function clearTemperaLayerImage(id: string) { drafts.delete(id) }
export async function loadTemperaLayerImageThumbnails(placements: { id: string }[]) {
  const images = await Promise.all(placements.map(({ id }) => getTemperaLayerImage(id)))
  const result = new Map<string, Blob>()
  for (const image of images) if (image) result.set(image.id, image.blob)
  return result
}
