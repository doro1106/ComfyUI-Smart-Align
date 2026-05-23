import type { ComfyAdapter } from "@/adapters/BaseAdapter"
import { computeTransforms } from "@/core/operations"
import { popSnapshot, pushSnapshot } from "@/core/undo"
import type { AlignAction, ExecuteOptions } from "@/core/types"

export class CommandService {
  constructor(private readonly adapter: ComfyAdapter) {}

  execute(action: AlignAction, options: ExecuteOptions = {}): void {
    const context = this.adapter.getActiveGraphContext()
    const selected = this.adapter.getSelectedItems(context)

    if (selected.length < 2) {
      this.adapter.showToast("Please select at least 2 nodes.", "warning")
      return
    }

    const snapshot = this.adapter.createSnapshot(context, selected)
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
