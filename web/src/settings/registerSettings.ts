import { usePanelStore } from "@/stores/panel.store"

type SettingType = "boolean" | "number" | "color"

interface SmartAlignSetting<T> {
  id: string
  name: string
  section: string
  type: SettingType
  defaultValue: T
  min?: number
  max?: number
  step?: number
  attrs?: Record<string, unknown>
  onChange: (value: T) => void
}

const STORAGE_PREFIX = "smart-align.setting."

function storageKey(id: string): string {
  return `${STORAGE_PREFIX}${id}`
}

function readStoredValue<T>(setting: SmartAlignSetting<T>): T {
  try {
    const raw = localStorage.getItem(storageKey(setting.id))
    return raw === null ? setting.defaultValue : (JSON.parse(raw) as T)
  } catch {
    return setting.defaultValue
  }
}

function writeStoredValue<T>(setting: SmartAlignSetting<T>, value: T): void {
  try {
    localStorage.setItem(storageKey(setting.id), JSON.stringify(value))
  } catch {
    // ComfyUI settings may still persist the value.
  }
}

function coerceNumber(value: unknown, fallback: number): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

function coerceColor(value: unknown, fallback: string): string {
  if (typeof value === "string") {
    return normalizeHexColor(value) || value || fallback
  }
  if (value && typeof value === "object") {
    const record = value as Record<string, any>
    return coerceColor(record.value ?? record.color ?? record.target?.value ?? record.detail?.value, fallback)
  }
  return fallback
}

function normalizeHexColor(value: string): string | null {
  const trimmed = value.trim()
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(trimmed)) {
    return trimmed
  }
  if (/^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(trimmed)) {
    return `#${trimmed}`
  }
  return null
}

function getNativeSettings(app: any): any {
  return app?.ui?.settings ?? app?.extensionManager?.setting ?? app?.extensionManager?.settings
}

function addNativeSetting<T>(nativeSettings: any, setting: SmartAlignSetting<T>): void {
  if (!nativeSettings?.addSetting) {
    return
  }

  nativeSettings.addSetting({
    id: setting.id,
    name: setting.name,
    category: ["zAlign", setting.section, setting.name],
    type: setting.type,
    defaultValue: setting.defaultValue,
    attrs: {
      ...(setting.attrs ?? {}),
      ...(setting.type === "number"
        ? {
            min: setting.min,
            max: setting.max,
            step: setting.step ?? 1
          }
        : {})
    },
    onChange: (nextValue: T) => {
      const normalized =
        setting.type === "number"
          ? (coerceNumber(nextValue, setting.defaultValue as number) as T)
          : setting.type === "boolean"
            ? (Boolean(nextValue) as T)
            : (coerceColor(nextValue, setting.defaultValue as string) as T)
      writeStoredValue(setting, normalized)
      setting.onChange(normalized)
    }
  })
}

export function registerSmartAlignSettings(app: any): void {
  const panel = usePanelStore()
  const settings: Array<SmartAlignSetting<any>> = [
    {
      id: "zAlign.Shortcut.HoldMode",
      name: "Hold Mode",
      section: "Shortcut",
      type: "boolean",
      defaultValue: false,
      onChange: (value: boolean) => panel.setHoldMode(value)
    },
    {
      id: "zAlign.Effects.NodeGlow",
      name: "Cyberpunk glow on selected nodes",
      section: "Effects",
      type: "boolean",
      defaultValue: false,
      onChange: (value: boolean) => panel.setCyberpunkNodeGlow(value)
    },
    {
      id: "zAlign.Effects.LinkGlowColor",
      name: "Selected link glow color",
      section: "Effects",
      type: "color",
      defaultValue: "#00e5ff",
      attrs: {
        style: "margin-right: 96px"
      },
      onChange: (value: string) => panel.setCyberpunkLinkGlowColor(value)
    },
    {
      id: "zAlign.Effects.LinkGlowEnabled",
      name: "Selected link glow",
      section: "Effects",
      type: "boolean",
      defaultValue: false,
      onChange: (value: boolean) => panel.setCyberpunkLinkGlow(value)
    },
    {
      id: "zAlign.Spacing.NodeVertical",
      name: "\u8282\u70b9\u7eb5\u5411\u95f4\u8ddd",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (value: number) => panel.setNodeVerticalSpacing(value)
    },
    {
      id: "zAlign.Spacing.NodeHorizontal",
      name: "\u8282\u70b9\u6a2a\u5411\u95f4\u8ddd",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (value: number) => panel.setNodeHorizontalSpacing(value)
    },
    {
      id: "zAlign.Spacing.GroupVertical",
      name: "\u7ec4\u7eb5\u5411\u95f4\u8ddd",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (value: number) => panel.setGroupVerticalSpacing(value)
    },
    {
      id: "zAlign.Spacing.GroupHorizontal",
      name: "\u7ec4\u6a2a\u5411\u95f4\u8ddd",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (value: number) => panel.setGroupHorizontalSpacing(value)
    }
  ]

  const nativeSettings = getNativeSettings(app)
  for (const setting of settings) {
    const value = readStoredValue(setting)
    setting.onChange(value)
    writeStoredValue(setting, value)
    addNativeSetting(nativeSettings, setting)
  }

  if (!nativeSettings?.addSetting) {
    console.warn("[SmartAlign] ComfyUI settings API not found; using localStorage settings fallback")
  }
}
