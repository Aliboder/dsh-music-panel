import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
const root = 'D:/SystemFiles/Documents/Project/DSH/plugins/dsh-music'
const file = join(root, 'src/client/components/ui/player-sheet.js')
const lines = readFileSync(file, 'utf8').split('\n')
const dir = join(root, 'src/client/components/ui/player-sheet')
mkdirSync(dir, { recursive: true })
function slices(ranges) { return ranges.map(([a, b]) => lines.slice(a - 1, b).join('\n')).join('\n\n') }
const jobs = [
  ['queue-list.js', [[20, 139]], ['/**', ' * 播放队列的窗口化渲染：滚动提示、行高常量与虚拟列表。', ' */'].join('\n')],
  ['tuning.js', [[141, 144], [171, 270]], ['/**', ' * 歌词样式的调参控件：标签、滑杆与网格。', ' */'].join('\n')],
  ['layout.js', [[146, 169]], ['/**', ' * 播放器卡片的尺寸常量与高度计算。', ' */'].join('\n')],
  ['index.js', [[1, 18], [272, 2863]], ''],
]
for (const [name, ranges, header] of jobs) {
  const body = slices(ranges)
  writeFileSync(join(dir, name), (header ? header + '\n\n' : '') + body + '\n', 'utf8')
  console.log('wrote ' + name)
}

// index 的 header 已在第一段里，避免重复