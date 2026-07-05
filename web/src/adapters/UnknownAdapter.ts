import type { ComfyAdapter } from "./BaseAdapter"
import type { AlignItem, AlignTransform, GraphContext, OperationSnapshot } from "@/core/types"

export class UnknownAdapter implements ComfyAdapter {
  readonly mode = "unknown" as const

  isAvailable(): boolean {
    return false
  }

  getActiveGraphContext(): GraphContext {
    return { graph: null, graphId: null, isRoot: true, depth: 0 }
  }

  getSelectedItems(): AlignItem[] {
    return []
  }

  applyTransforms(_: GraphContext, __: AlignTransform[]): void {}

  createSnapshot(context: GraphContext): OperationSnapshot {
    return {
      id: `${Date.now()}`,
      graphId: context.graphId,
      isRoot: context.isRoot,
      createdAt: Date.now(),
      items: []
    }
  }

  restoreSnapshot(): void {}

  refresh(): void {}

  showToast(message: string, type: "info" | "success" | "warning" | "error" = "info"): void {
    console[type === "error" ? "error" : type === "warning" ? "warn" : "log"](`[SmartAlign] ${message}`)
  }

  getGroupChildren(): AlignItem[] {
    return []
  }
}
