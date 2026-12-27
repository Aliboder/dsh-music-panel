/**
 * The tiny slice of `lucide-react` the ported Pendolo renderer needs.
 *
 * The plugin does not ship lucide-react (its own icons live in src/15-icons.js and
 * src/19-extra-icons.js). Pendolo only draws the theme's lyric icon on the balance
 * wheel and falls back to `Star` when the theme carries none, so one faithful star
 * path is enough; anything else resolves to the same placeholder.
 */

import React from 'react'

const starPath = 'M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.68l-5.9 3.1 1.13-6.58L2.45 9.54l6.6-.96L12 2.6z'

function makeIcon(path) {
  return function Icon(props) {
    const size = Number(props && props.size) || 24
    return React.createElement(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'currentColor',
        stroke: 'currentColor',
        strokeWidth: 1,
        'aria-hidden': 'true',
        style: props && props.style,
        className: props && props.className,
      },
      React.createElement('path', { d: path }),
    )
  }
}

export const Star = makeIcon(starPath)
export const Disc3 = makeIcon('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z')
export const Aperture = makeIcon(starPath)
export const Cone = makeIcon(starPath)
export const Layers = makeIcon(starPath)
export const Columns3 = makeIcon(starPath)
export const Wind = makeIcon(starPath)
export const Square = makeIcon('M4 4h16v16H4z')
export const ImagePlus = makeIcon(starPath)
export const Trash2 = makeIcon(starPath)
export const PenLine = makeIcon('M4 16L16 4l4 4L8 20H4zM13 20h8')
export const ArrowUpDown = makeIcon('M3 7l4-4 4 4M7 3v17M13 17l4 4 4-4M17 21V4')
export const Snowflake = makeIcon('M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3')
export const Blend = makeIcon('M2 9a7 7 0 1 0 14 0 7 7 0 1 0-14 0M8 15a7 7 0 1 0 14 0 7 7 0 1 0-14 0')
export const Pencil = makeIcon(starPath)
export const Plus = makeIcon('M12 5v14M5 12h14')
export const Upload = makeIcon(starPath)
export const Smile = makeIcon(starPath)
export const SeparatorVertical = makeIcon(starPath)
export const Hourglass = makeIcon(starPath)
export const EyeOff = makeIcon(starPath)
export const RotateCcw = makeIcon(starPath)
export const RotateCw = makeIcon('M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6')
export const AlignLeft = makeIcon(starPath)
export const AudioWaveform = makeIcon(starPath)
export const Move = makeIcon(starPath)
export const Spline = makeIcon(starPath)
export const Frame = makeIcon(starPath)
export const Sparkles = makeIcon(starPath)
export const WandSparkles = makeIcon(starPath)
export const Scan = makeIcon(starPath)
export const Ghost = makeIcon(starPath)
export const Highlighter = makeIcon(starPath)
export const defaultIcon = Star
export const Camera = makeIcon('M4 7h3l2-3h6l2 3h3v12H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z')
export const Orbit = makeIcon('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18')
export const X = makeIcon('M6 6l12 12M18 6L6 18')
// 隐喻（metaphor）的调参面板图标：对比度 / 剪刀。
export const Contrast = makeIcon('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20a10 10 0 0 0 0-20z')
export const Scissors = makeIcon('M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.5 15.5M20 20L8.5 8.5')
export const ChevronRight = makeIcon(starPath)
export const ChevronDown = makeIcon(starPath)
export const Replace = makeIcon(starPath)
export const Download = makeIcon(starPath)
export const Loader2 = makeIcon(starPath)
