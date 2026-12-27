// 替身上游：src/components/visualizer/preview/pictureImages.ts
// DSH 每次打开都创建独立窗口，使用随包缩略图填充首屏，避免每次重绘 20 个舞台。
// 悬停仍由原版 LivePicture 接管动画，背景和其他图片仍使用原版队列。
import { imageOf as captured } from '../../../../../folia/src/components/visualizer/preview/pictureImages'
export { keepImage, subscribeImages } from '../../../../../folia/src/components/visualizer/preview/pictureImages'

declare const studioHost: { thumbnail: (mode: string) => string }
const thumbnails = new Map<string, HTMLElement>()
export function imageOf(key: string) {
  const image = captured(key)
  if (image !== undefined) return image
  const id = /^\["style","([a-z]+)",/.exec(key)?.[1]
  if (!id) return undefined
  const ready = thumbnails.get(id)
  if (ready) return ready
  const url = studioHost.thumbnail(id)
  if (!url) return undefined
  const frame = document.createElement('div')
  const picture = document.createElement('img')
  picture.alt = ''
  picture.style.cssText = 'width:100%;height:100%;object-fit:cover'
  picture.src = url
  frame.appendChild(picture)
  thumbnails.set(id, frame)
  return frame
}
