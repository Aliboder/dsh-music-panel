// 替身上游：src/services/fontStrokes/index.ts。DSH 复用雾笺的字体骨架，按需生成画布和 SVG 的笔画遮罩。
import { fontStackOfKey, fontWeightOfKey } from '../../../../folia/src/services/fontStrokes/fontStrokesKey'
import { EM_UNITS, type FontStrokesGlyph } from '../../../../folia/src/services/fontStrokes/fontStrokesOutline'
import { isModelChar } from '../../../../folia/src/services/fontStrokes/fontStrokesRaster'
import { skeletonPolys } from '../../../../folia/src/components/visualizer/nebbia/nebbiaSkeleton'
export { normalizeFontStrokesWeight, fontStrokesKeyOf } from '../../../../folia/src/services/fontStrokes/fontStrokesKey'
export { isModelChar }

// 上游的绘制器最后用实际文字裁切。把每一段中线扩成同向的四边形，让相邻笔画独立显现。
function trace(fontKey: string, ch: string): FontStrokesGlyph | null {
    const family = fontStackOfKey(fontKey)
    const weight = fontWeightOfKey(fontKey)
    if (!family || !weight) return null
    const paths = skeletonPolys(ch, family, weight)?.filter(path => path.length > 1)
    if (!paths?.length) return null
    const radius = Math.round(EM_UNITS * (0.034 + weight * 0.00006))
    const pens = paths.map(path => Int16Array.from(path.flat(), value => Math.round(value * EM_UNITS)))
    const outlines = pens.map(pen => {
        const rings: Int16Array[] = []
        for (let i = 2; i < pen.length; i += 2) {
            const x = pen[i - 2], y = pen[i - 1], endX = pen[i], endY = pen[i + 1]
            const dx = endX - x, dy = endY - y
            const span = Math.hypot(dx, dy)
            if (!span) continue
            const u = radius * dx / span, v = radius * dy / span
            rings.push(new Int16Array([
                x - u - v, y - v + u, x - u + v, y - v - u,
                endX + u + v, endY + v - u, endX + u - v, endY + v + u,
            ]))
        }
        return rings
    })
    const brush = new Uint8Array(pens.length).fill(Math.ceil(2.9 * radius * 256 / EM_UNITS))
    return { pens, outlines, brush }
}

// 不预扫整首，离开舞台或清空歌词时释放。上游的画布表以字形为 WeakMap 键。
const glyphs = new Map<string, FontStrokesGlyph | null>()
let consumers = 0
export const clearFontStrokes = () => glyphs.clear()
export const getFontStrokes = (key: string, ch: string): FontStrokesGlyph | null => {
    if (!isModelChar(ch) || typeof document === 'undefined') return null
    const id = key + ':' + ch
    if (glyphs.has(id)) return glyphs.get(id)!
    const glyph = trace(key, ch)
    if (glyphs.size >= 256) glyphs.delete(glyphs.keys().next().value!)
    glyphs.set(id, glyph)
    return glyph
}
export const registerFontStrokesConsumer = () => {
    if (++consumers === 1) document.fonts?.addEventListener('loadingdone', clearFontStrokes)
    return () => {
        if (--consumers === 0) {
            document.fonts?.removeEventListener('loadingdone', clearFontStrokes)
            clearFontStrokes()
        }
    }
}
// 骨架同步生成，无异步模型到达事件。
export const subscribeFontStrokes = () => () => {}
