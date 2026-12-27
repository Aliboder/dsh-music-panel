// 面板共享客户端现有原语，不在 Studio 分包中再打包 React 或 DSH。
import { useLayoutEffect, useState, type ElementType } from 'react'
import { useRowNaming } from '../../../folia/src/components/modal/settings/kit/Row'

declare const studioHost: { controls: Record<string, ElementType> }
export const controls = studioHost.controls

// Folia 的 Row 用 aria-labelledby 命名控件，DSH Switch 等原语则要求直接传文字。
export function useControlName(labelledBy?: string) {
  const { labelId } = useRowNaming()
  const id = labelledBy || labelId
  const [label, setLabel] = useState('')
  useLayoutEffect(() => {
    const text = id ? document.getElementById(id)?.textContent?.trim() || '' : ''
    if (text !== label) setLabel(text)
  })
  return label
}
