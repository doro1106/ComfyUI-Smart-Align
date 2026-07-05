import type { AlignItem, AlignTransform, GraphContext, OperationSnapshot } from "@/core/types"

export interface ComfyAdapter {
  readonly mode: "vue" | "canvas" | "unknown"
  isAvailable(): boolean
  getActiveGraphContext(): GraphContext
  getSelectedItems(context: GraphContext): AlignItem[]
  applyTransforms(context: GraphContext, transforms: AlignTransform[]): void
  applyTransformsToItems?(context: GraphContext, items: AlignItem[], transforms: AlignTransform[]): number
  createSnapshot(context: GraphContext, items: AlignItem[]): OperationSnapshot
  restoreSnapshot(snapshot: OperationSnapshot): void
  refresh(context: GraphContext): void
  showToast(message: string, type?: "info" | "success" | "warning" | "error"): void
  getGroupChildren?(context: GraphContext, groups: AlignItem[]): AlignItem[]
}
