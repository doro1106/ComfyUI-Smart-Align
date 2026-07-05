import type { ComfyAdapter } from "@/adapters/BaseAdapter"
import { computeTransforms } from "@/core/operations"
import { popSnapshot, pushSnapshot } from "@/core/undo"
import type { AlignAction, ExecuteOptions } from "@/core/types"
// 引入统一的选择整理方法，避免组内节点单独参与计算。
import { resolveEffectiveSelection } from "@/services/selection.service"

export class CommandService {
  constructor(private readonly adapter: ComfyAdapter) {}

  execute(action: AlignAction, options: ExecuteOptions = {}): void {
    const context = this.adapter.getActiveGraphContext()
    // 先读取 ComfyUI 返回的原始选择内容。
    const rawSelected = this.adapter.getSelectedItems(context)
    // 把组框作为整体，并从计算列表中去掉组内节点。
    const { items: selected, groupChildren } = resolveEffectiveSelection(this.adapter, context, rawSelected)

    if (selected.length < 2) {
      this.adapter.showToast("Please select at least 2 nodes.", "warning")
      return
    }

    // 撤销记录既保存顶层对象，也保存实际会跟随移动的组内节点。
    const snapshotItems = uniqueItems([...selected, ...groupChildren])
    // 创建本次操作的完整撤销记录。
    const snapshot = this.adapter.createSnapshot(context, snapshotItems)
    const transforms = computeTransforms(action, selected, options)
    const applied = this.adapter.applyTransformsToItems
      ? this.adapter.applyTransformsToItems(context, selected, transforms)
      : (this.adapter.applyTransforms(context, transforms), transforms.length)

    this.adapter.refresh(context)
    if (applied < 1) {
      this.adapter.showToast("Failed to write node changes. Check the SmartAlign console diagnostics.", "error")
      return
    }

    pushSnapshot(snapshot)
    this.adapter.showToast("Done.", "success")
  }

  undo(): void {
    const snapshot = popSnapshot()
    if (!snapshot) {
      this.adapter.showToast("No Smart Align operation to undo.", "info")
      return
    }
    this.adapter.restoreSnapshot(snapshot)
  }
}

// 按画布唯一编号去重，避免同一节点在撤销记录中出现两次。
function uniqueItems<T extends { locatorId: string }>(items: T[]): T[] {
  // 保存已经加入结果的唯一编号。
  const seen = new Set<string>()
  // 只保留第一次出现的对象。
  return items.filter((item) => {
    // 已出现的对象直接跳过。
    if (seen.has(item.locatorId)) return false
    // 记录当前对象的唯一编号。
    seen.add(item.locatorId)
    // 当前对象可以保留。
    return true
  })
}
