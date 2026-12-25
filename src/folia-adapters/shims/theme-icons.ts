// 仅打包本地主题能选中的图标，保持 lucide-react/dynamicIconImports 的接口。
export default {
  'moon': () => import('lucide-react/dist/esm/icons/moon.mjs'),
  'cloud-rain': () => import('lucide-react/dist/esm/icons/cloud-rain.mjs'),
  'heart': () => import('lucide-react/dist/esm/icons/heart.mjs'),
  'leaf': () => import('lucide-react/dist/esm/icons/leaf.mjs'),
  'sparkles': () => import('lucide-react/dist/esm/icons/sparkles.mjs'),
  'sun': () => import('lucide-react/dist/esm/icons/sun.mjs'),
  'flame': () => import('lucide-react/dist/esm/icons/flame.mjs'),
  'clock': () => import('lucide-react/dist/esm/icons/clock.mjs'),
  'music': () => import('lucide-react/dist/esm/icons/music.mjs'),
  'star': () => import('lucide-react/dist/esm/icons/star.mjs'),
}
