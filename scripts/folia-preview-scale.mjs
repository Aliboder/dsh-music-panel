import { readFileSync } from 'node:fs'

// Folia 预览固定 1 倍画布。保留原版布局和设备像素比，只让缩小后的预览
// 选择 Folia 已支持的画布倍率。普通播放继续使用用户设置。
export function adaptPreviewScale(context) {
  context.onLoad({ filter: /[\\/]Visualizer(Cadenza|Diorama|Fume|Hanabi|Lumiere|Metaphor|Miro|Monet|Pendolo|Sonnet|Tempera)\.tsx$/ }, ({ path }) => {
    const source = readFileSync(path, 'utf8')
    const contents = source.replace(/isPreviewMode \? 1 : (renderQuality|quality)\.scale/g,
      'isPreviewMode ? (props.previewRenderScale ?? 1) : $1.scale')
      .replace('[isPreviewMode, renderQuality.scale]', '[isPreviewMode, props.previewRenderScale, renderQuality.scale]')
    if (!contents.includes('props.previewRenderScale ?? 1') || !source.includes('} = props;')) {
      throw Error('请复核原版预览画布倍率 ' + path)
    }
    return { loader: 'tsx', contents }
  })
}
