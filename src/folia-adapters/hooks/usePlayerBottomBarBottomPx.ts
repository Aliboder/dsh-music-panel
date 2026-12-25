// 替身上游：src/hooks/usePlayerBottomBarBottomPx.ts。DSH 的胶囊底距固定为 16px。
// 沿用 Folia 的净空计算和显隐弹簧。收起胶囊或打开遮挡字幕的面板时让位。
import { createContext, useContext, useEffect } from 'react'
import { useSpring, useTransform } from 'framer-motion'
import { resolvePlayerSubtitleBottomFromPresence } from '../../../folia/src/utils/playerBottomBarLayout'

const SUBTITLE_PRESENCE_SPRING = { stiffness: 280, damping: 28 } as const
export const SubtitleDockContext = createContext(false)
export const usePlayerSubtitleYieldsToDock = () => useContext(SubtitleDockContext)
export const usePlayerSubtitleBottomPx = (isPlayerChromeHidden = false) => {
    const presence = useSpring(isPlayerChromeHidden ? 0 : 1, SUBTITLE_PRESENCE_SPRING)
    useEffect(() => {
        presence.set(isPlayerChromeHidden ? 0 : 1)
    }, [presence, isPlayerChromeHidden])
    return useTransform(presence, value => resolvePlayerSubtitleBottomFromPresence(16, value))
}
