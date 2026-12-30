// Folia 用 React 19，DSH 还可能提供 React 18。两个 reconciler 在模块初始化时
// 就会读各自版本的 React 内部状态。必须先选择再加载，且 Canvas 和 hooks 共用一份。
import React from 'react'

const fiber = React.version.startsWith('18.')
  ? require('../vendor/r3f/r3f8.mjs')
  : require('../vendor/r3f/r3f9.mjs')

export const { Canvas, useFrame, useThree } = fiber
