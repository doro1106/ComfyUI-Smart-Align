import type { AlignAction, AlignItem } from "@/core/types"
import type { usePanelStore } from "@/stores/panel.store"

type PanelState = ReturnType<typeof usePanelStore>

export function spacingForAction(action: AlignAction, items: AlignItem[], panel: PanelState): number {
  const groupSpacing = items.length > 0 && items.every((item) => item.type === "group")
  const vertical = action === "distribute-vertical"

  if (groupSpacing) {
    return vertical ? panel.groupVerticalSpacing : panel.groupHorizontalSpacing
  }

  return vertical ? panel.nodeVerticalSpacing : panel.nodeHorizontalSpacing
}
