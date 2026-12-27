import React, { useId, useState } from 'react';

// Host settings-kit adapter for the Folia SettingsPanels.
// The panels themselves stay Folia's; only these primitives are mapped to the plugin's DOM.

const tGlobal = (key: string, vars?: Record<string, unknown>): string => {
    const fn = (globalThis as { MP_FOLIA_T?: (key: string, vars?: Record<string, unknown>) => unknown }).MP_FOLIA_T
    if (typeof fn === 'function') {
        const value = fn(key, vars)
        if (typeof value === 'string' && value !== key && value !== '') return value
    }
    return '';
}

const text = (value: unknown): React.ReactNode => (value === null || value === undefined ? null : value as React.ReactNode)

export type SettingsGroupDef = { id?: string; titleKey?: string; [key: string]: unknown }
export type SettingsOptionDef = Record<string, unknown>
export type PictureState = { visible: boolean; chosen: boolean; active: boolean }

const sectionStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '2px', padding: '4px 0 8px' }
const groupTitleStyle: React.CSSProperties = { fontSize: '12px', lineHeight: '20px', fontWeight: 600, color: 'var(--dsw-alias-label-secondary)', padding: '8px 2px 4px' }
const rowStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', minHeight: '40px', padding: '4px 2px', borderTop: '.5px solid var(--dsw-alias-border-l1, rgba(255,255,255,.07))' }
const labelStyle: React.CSSProperties = { fontSize: '13px', lineHeight: '20px', color: 'var(--dsw-alias-label-primary)', flex: '1 1 auto', minWidth: '0' }
const hintStyle: React.CSSProperties = { fontSize: '11px', lineHeight: '16px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' }
const controlStyle: React.CSSProperties = { flex: '0 0 auto', display: 'flex', alignItems: 'center', gap: '6px', maxWidth: '65%', flexWrap: 'wrap', justifyContent: 'flex-end' }
const fieldStyle: React.CSSProperties = { height: '28px', minWidth: '120px', padding: '0 8px', borderRadius: '8px', border: '.5px solid var(--dsw-alias-border-l1, rgba(255,255,255,.12))', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', font: 'inherit', fontSize: '12px' }

export const Group: React.FC<{ def: SettingsGroupDef; bare?: boolean; action?: React.ReactNode; preview?: React.ReactNode; foot?: React.ReactNode; children?: React.ReactNode }> = ({ def, bare, action, preview, foot, children }) => (
    <section style={sectionStyle}>
        {!bare && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}><div style={groupTitleStyle}>{tGlobal(String(def && def.titleKey || ''))}</div>{action}</div>}
        {preview ? <div style={{ padding: '4px 0' }}>{preview}</div> : null}
        <div>{children}</div>
        {foot ? <div style={{ ...hintStyle, padding: '4px 2px' }}>{foot}</div> : null}
    </section>
)

export const Row: React.FC<{ label?: React.ReactNode; hint?: React.ReactNode; note?: React.ReactNode; notice?: React.ReactNode; below?: React.ReactNode; sub?: boolean; disabled?: boolean; option?: SettingsOptionDef; children?: React.ReactNode }> = ({ label, hint, note, notice, below, sub, disabled, children }) => (
    <div style={{ ...rowStyle, ...(sub ? { paddingLeft: '12px' } : null), ...(disabled ? { opacity: 0.5 } : null) }}>
        <div style={{ ...labelStyle, paddingLeft: sub ? '6px' : 0 }}>
            <div>{text(label) || text(notice)}</div>
            {hint ? <div style={hintStyle}>{text(hint)}</div> : null}
            {note ? <div style={hintStyle}>{text(note)}</div> : null}
            {below ? <div style={{ marginTop: '6px' }}>{below}</div> : null}
        </div>
        <div style={controlStyle}>{children}</div>
    </div>
)

export const Toggle: React.FC<{ checked?: boolean; onChange?: (next: boolean) => void; disabled?: boolean; labelledBy?: string }> = ({ checked, onChange, disabled }) => (
    <button type="button" role="switch" aria-checked={checked === true} disabled={disabled} onClick={() => onChange && onChange(checked !== true)} style={{ width: '38px', height: '22px', borderRadius: '999px', border: 0, background: checked ? 'var(--dsw-alias-state-business-primary)' : 'var(--dsw-alias-bg-layer-2)', position: 'relative', cursor: disabled ? 'not-allowed' : 'pointer' }}>
        <span style={{ position: 'absolute', top: '3px', left: checked ? '19px' : '3px', width: '16px', height: '16px', borderRadius: '50%', background: '#fff', transition: 'left .15s' }} />
    </button>
)

export const Segmented: React.FC<{ value?: string; options?: ReadonlyArray<{ value: string; label: string; disabled?: boolean; icon?: React.ReactNode }>; onChange?: (value: string) => void; fill?: boolean; disabled?: boolean }> = ({ value, options = [], onChange, disabled }) => (
    <div style={{ display: 'inline-flex', gap: '2px', padding: '2px', borderRadius: '8px', background: 'var(--dsw-alias-bg-layer-2)', opacity: disabled ? 0.5 : 1 }}>
        {options.map(option => (
            <button key={option.value} type="button" disabled={disabled || option.disabled} onClick={() => { if (option.value !== value && onChange) onChange(option.value) }} style={{ border: 0, borderRadius: '6px', padding: '4px 8px', fontSize: '12px', cursor: option.disabled ? 'not-allowed' : 'pointer', background: option.value === value ? 'var(--dsw-alias-bg-layer-1)' : 'transparent', color: 'var(--dsw-alias-label-primary)' }}>{option.icon}{option.label}</button>
        ))}
    </div>
)

export const Slider: React.FC<{ value?: number; min?: number; max?: number; step?: number; onChange?: (value: number) => void; disabled?: boolean; stacked?: boolean }> = ({ value = 0, min = 0, max = 1, step = 0.01, onChange, disabled }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '160px' }}>
        <input type="range" className="mp-range" min={min} max={max} step={step} value={value} disabled={disabled}
            onChange={event => onChange?.(Number(event.target.value))}
            style={{ flex: '1 1 auto', minWidth: 0,
                '--mp-fill': (max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) * 100 : 0) + '%',
            } as React.CSSProperties} />
        <span style={{ fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)', width: '36px', textAlign: 'right' }}>{String(value)}</span>
    </div>
)

export const Button: React.FC<{ onClick?: () => void; variant?: string; icon?: React.ComponentType<{ size?: number }>; tip?: string; disabled?: boolean; children?: React.ReactNode }> = ({ onClick, icon: Icon, tip, disabled, children }) => (
    <button type="button" title={tip} disabled={disabled} onClick={onClick} style={{ minHeight: '28px', padding: children ? '0 9px' : 0, width: children ? 'auto' : '28px', border: 0, borderRadius: '8px', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', font: 'inherit', fontSize: '12px', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1 }}>
        {Icon ? <Icon size={14} /> : null}{children}
    </button>
)

export const Select: React.FC<{ value?: string; options?: ReadonlyArray<{ value: string; label: string }>; onChange?: (value: string) => void; label?: string; disabled?: boolean }> = ({ value, options = [], onChange, label, disabled }) => (
    <select aria-label={label} value={value} disabled={disabled} onChange={event => onChange && onChange(event.target.value)} style={fieldStyle}>
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
)

export const TextField: React.FC<{ value?: string; placeholder?: string; onChange?: (value: string) => void; onCommit?: () => void; label?: string; disabled?: boolean }> = ({ value, placeholder, onChange, label, disabled }) => (
    <input type="text" aria-label={label} value={value || ''} placeholder={placeholder} disabled={disabled} onChange={event => onChange && onChange(event.target.value)} style={{ ...fieldStyle, width: '190px' }} />
)

export const TextArea: React.FC<{ value?: string; placeholder?: string; onChange?: (value: string) => void; label?: string }> = ({ value, placeholder, onChange, label }) => (
    <textarea aria-label={label} value={value || ''} placeholder={placeholder} onChange={event => onChange && onChange(event.target.value)} style={{ ...fieldStyle, height: '72px', width: '190px', padding: '6px 8px' }} />
)

export const Reveal: React.FC<{ when?: boolean; children?: React.ReactNode }> = ({ when, children }) => (when === false ? null : <>{children}</>)
export const Tooltip: React.FC<{ text?: string; children?: React.ReactNode }> = ({ text, children }) => <span title={text}>{children}</span>
export const Status: React.FC<{ children?: React.ReactNode }> = ({ children }) => <div style={hintStyle}>{children}</div>
export const Value: React.FC<{ children?: React.ReactNode }> = ({ children }) => <span style={{ fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' }}>{children}</span>
export const PictureGrid: React.FC<{ value?: string; options?: ReadonlyArray<{ value: string; label: string }>; onChange?: (value: string) => void; columns?: number; picture?: (value: string, state: PictureState) => React.ReactNode }> = ({ value, options = [], onChange, columns = 3, picture }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(' + columns + ', minmax(0,1fr))', gap: '6px' }}>
        {options.map(option => (
            <button key={option.value} type="button" onClick={() => onChange && onChange(option.value)} style={{ border: option.value === value ? '1px solid var(--dsw-alias-state-business-primary)' : '.5px solid var(--dsw-alias-border-l1)', borderRadius: '8px', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', padding: '4px', font: 'inherit', fontSize: '11px' }}>
                {picture ? picture(option.value, { visible: true, chosen: option.value === value, active: false }) : option.label}
            </button>
        ))}
    </div>
)
export const PictureChecks: React.FC<{ value?: string[]; options?: ReadonlyArray<{ value: string; label: string }>; onChange?: (value: string[]) => void }> = ({ value = [], options = [], onChange }) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {options.map(option => <button key={option.value} type="button" onClick={() => { const next = value.indexOf(option.value) >= 0 ? value.filter(v => v !== option.value) : value.concat(option.value); if (onChange) onChange(next) }} style={{ ...fieldStyle, height: '26px', background: value.indexOf(option.value) >= 0 ? 'var(--dsw-alias-state-business-primary)' : 'var(--dsw-alias-bg-layer-1)' }}>{option.label}</button>)}
    </div>
)
export const Tabs: React.FC<{ children?: React.ReactNode }> = ({ children }) => <div>{children}</div>
export const SliderControl: React.FC<Record<string, unknown>> = () => null
export const ToggleControl: React.FC<Record<string, unknown>> = () => null
export const useSettingsKitTheme = () => ({})
export const SettingsKitThemeContext = React.createContext(null)
export const settingsTokens = () => ({})
export const FIELD_SURFACE_CLASS = ''
export const FIELD_CLASS = ''
export const percent = (value: number) => String(Math.round(value * 100)) + '%'
export const times = (value: number) => String(value) + '×'

export const SliderRow: React.FC<{ label?: React.ReactNode; value?: number; min?: number; max?: number; step?: number; format?: (value: number) => string; onChange?: (value: number) => void; disabled?: boolean }> = ({ label, value = 0, min = 0, max = 1, step = 0.01, format, onChange, disabled }) => (
    <Row label={label}><Slider value={value} min={min} max={max} step={step} onChange={onChange} disabled={disabled} /><span style={{ fontSize: '11px', width: '44px', textAlign: 'right' }}>{format ? format(value) : String(value)}</span></Row>
)
export const ToggleRow: React.FC<{ label?: React.ReactNode; checked?: boolean; onChange?: (next: boolean) => void; note?: React.ReactNode; disabled?: boolean }> = ({ label, checked, onChange, note, disabled }) => (
    <Row label={label} note={note} disabled={disabled}><Toggle checked={checked} onChange={onChange} disabled={disabled} /></Row>
)

const Stub = () => null
export const CommonBackgroundSettingsCard = Stub
export const LatentBackgroundSettingsCard = Stub
export const MonetBackgroundSettingsCard = Stub
export const NomandBackgroundSettingsCard = Stub
export const SoraBackgroundSettingsCard = Stub
export const UrlBackgroundSettingsCard = Stub
export const CappellaSettingsPanel = Stub
export const ClassicSettingsPanel = Stub
export const CadenzaSettingsPanel = Stub
export const CladdaghSettingsPanel = Stub
export const DioramaSettingsPanel = Stub
export const FumeSettingsPanel = Stub
export const HanabiSettingsPanel = Stub
export const LumiereSettingsPanel = Stub
export const MachiSettingsPanel = Stub
export const MonetSettingsPanel = Stub
export const NebbiaSettingsPanel = Stub
export const PartitaSettingsPanel = Stub
export const SonnetSettingsPanel = Stub
export const StillSettingsPanel = Stub
export const TemperaSettingsPanel = Stub
export const TiltSettingsPanel = Stub
export const NEBBIA_APPEAR_LABEL_KEYS: Record<string, string> = {}
export const NEBBIA_FADE_LABEL_KEYS: Record<string, string> = {}
export default Stub
