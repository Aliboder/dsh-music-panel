/** Folia 登录窗用到的 lucide 图标（插件只渲染结构，不复制图标库）。 */
import React from 'react'
const make = () => (props = {}) => React.createElement('svg', {
  viewBox: '0 0 24 24',
  width: props.size || 16,
  height: props.size || 16,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  className: props.className,
  'aria-hidden': 'true',
}, React.createElement('circle', { cx: 12, cy: 12, r: 8.5 }), React.createElement('path', { d: 'M8 12h8' }))
export const AppWindow = make()
export const ChevronDown = make()
export const ExternalLink = make()
export const ListChecks = make()
export const Loader2 = make()
export const QrCode = make()
export const Smartphone = make()
export const User = make()
export const Ban = make()
export const CircleHelp = make()
export const Clock = make()
export const RefreshCw = make()
export const ServerOff = make()
export const UserX = make()
export const WifiOff = make()
export const PackagePlus = make()
export const Search = make()
export const ChevronRight = make()
export const Check = make()
export const FolderOpen = make()
export const TriangleAlert = make()
export const X = make()
