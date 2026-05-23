import type { ComfyAdapter } from "./BaseAdapter"
import { GraphAdapter } from "./GraphAdapter"
import { CanvasV2Adapter } from "./CanvasV2Adapter"
import { UnknownAdapter } from "./UnknownAdapter"

export function detectCanvasVersion(app: any): "v1" | "v2" | "unknown" {
  if (!app) return "unknown"

  if (
    app.canvas?.vueFlow ||
    app.vueFlow ||
    app.nodeStore ||
    app.canvas?.nodeStore
  ) {
    return "v2"
  }

  if ((window as any).__comfy__) {
    return "v2"
  }

  if (app.canvas?.graph?._nodes || app.canvas?.graph?.nodes) {
    return "v1"
  }

  if (app.graph?._nodes || app.graph?.nodes) {
    return "v1"
  }

  if ((window as any).LiteGraph) {
    return "v1"
  }

  return "unknown"
}

export function createAdapter(app: any): ComfyAdapter {
  const version = detectCanvasVersion(app)

  switch (version) {
    case "v1":
      console.log("[SmartAlign] 检测到 ComfyUI 1.0 (LiteGraph) 画布")
      return new GraphAdapter(app)

    case "v2":
      console.log("[SmartAlign] 检测到 ComfyUI 2.0 (VueFlow) 画布")
      return new CanvasV2Adapter(app)

    case "unknown":
    default:
      console.warn("[SmartAlign] 无法检测画布版本，尝试 GraphAdapter")
      if (app) return new GraphAdapter(app)
      return new UnknownAdapter()
  }
}
