import React from 'react';

// 视觉包只使用分组、提示和背景设置占位。歌词样式面板的控件由 Studio 接入 DSH 原语。

const tGlobal = (key: string, vars?: Record<string, unknown>): string => {
    const fn = (globalThis as { MP_FOLIA_T?: (key: string, vars?: Record<string, unknown>) => unknown }).MP_FOLIA_T
    if (typeof fn === 'function') {
        const value = fn(key, vars)
        if (typeof value === 'string' && value !== key && value !== '') return value
    }
    return '';
}

export type SettingsGroupDef = { id?: string; titleKey?: string; [key: string]: unknown }

const sectionStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '2px', padding: '4px 0 8px' }
const groupTitleStyle: React.CSSProperties = { fontSize: '12px', lineHeight: '20px', fontWeight: 600, color: 'var(--dsw-alias-label-secondary)', padding: '8px 2px 4px' }
const hintStyle: React.CSSProperties = { fontSize: '11px', lineHeight: '16px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' }

export const Group: React.FC<{ def: SettingsGroupDef; bare?: boolean; action?: React.ReactNode; preview?: React.ReactNode; foot?: React.ReactNode; children?: React.ReactNode }> = ({ def, bare, action, preview, foot, children }) => (
    <section style={sectionStyle}>
        {!bare && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}><div style={groupTitleStyle}>{tGlobal(String(def && def.titleKey || ''))}</div>{action}</div>}
        {preview ? <div style={{ padding: '4px 0' }}>{preview}</div> : null}
        <div>{children}</div>
        {foot ? <div style={{ ...hintStyle, padding: '4px 2px' }}>{foot}</div> : null}
    </section>
)

export const Tooltip: React.FC<{ text?: string; children?: React.ReactNode }> = ({ text, children }) => <span title={text}>{children}</span>
export const SettingsKitThemeContext = React.createContext(null)
export const settingsTokens = () => ({})

const Stub = () => null
export const CommonBackgroundSettingsCard = Stub
export const LatentBackgroundSettingsCard = Stub
export const MonetBackgroundSettingsCard = Stub
export const NomandBackgroundSettingsCard = Stub
export const SoraBackgroundSettingsCard = Stub
export const UrlBackgroundSettingsCard = Stub
export default Stub
