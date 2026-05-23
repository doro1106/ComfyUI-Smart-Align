import type { ComfyAdapter } from "@/adapters/BaseAdapter"
import { createAdapter } from "@/adapters/AdapterFactory"
import { UnknownAdapter } from "@/adapters/UnknownAdapter"

let adapter: ComfyAdapter | null = null
let currentApp: any = null

export function initAdapter(app: any): ComfyAdapter {
  currentApp = app
  adapter = createAdapter(app)
  return adapter
}

export function getAdapter(): ComfyAdapter {
  if (!adapter) {
    console.warn("[SmartAlign] adapter has not been initialized")
    adapter = currentApp ? createAdapter(currentApp) : new UnknownAdapter()
  }
  return adapter
}

export function refreshAdapter(app: any = currentApp): ComfyAdapter {
  currentApp = app
  adapter = app ? createAdapter(app) : new UnknownAdapter()
  return adapter
}

export function getCurrentApp(): any {
  return currentApp
}
