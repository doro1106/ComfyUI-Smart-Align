import { defineStore } from "pinia"
import type { AlignAction } from "@/core/types"

export const usePanelStore = defineStore("smart-align-panel", {
  state: () => ({
    isAlignPanelOpen: false,
    holdMode: false,
    holdOpenSuppressed: false,
    isAltPressed: false,
    hoveredAction: null as AlignAction | null,
    spacing: 32,
    nodeHorizontalSpacing: 50,
    nodeVerticalSpacing: 50,
    groupHorizontalSpacing: 50,
    groupVerticalSpacing: 50,
    cyberpunkNodeGlow: false,
    cyberpunkLinkGlow: false,
    cyberpunkLinkGlowColor: "#00e5ff",
    position: {
      x: 96,
      y: 120
    }
  }),
  actions: {
    toggleAlignPanel() {
      if (this.isAlignPanelOpen) {
        this.closeAll()
        return
      }
      this.isAlignPanelOpen = true
    },
    openAlignPanel() {
      this.isAlignPanelOpen = true
    },
    closeAlignPanel() {
      this.isAlignPanelOpen = false
      this.hoveredAction = null
    },
    closeAll() {
      this.isAlignPanelOpen = false
      this.hoveredAction = null
    },
    setPosition(x: number, y: number) {
      this.position = { x, y }
    },
    setAltPressed(value: boolean) {
      this.isAltPressed = value
    },
    setHoveredAction(action: AlignAction | null) {
      this.hoveredAction = action
    },
    setHoldMode(value: boolean) {
      this.holdMode = value
    },
    suppressHoldOpenUntilKeyup() {
      this.holdOpenSuppressed = true
    },
    clearHoldOpenSuppression() {
      this.holdOpenSuppressed = false
    },
    setNodeHorizontalSpacing(value: number) {
      this.nodeHorizontalSpacing = value
      this.spacing = value
    },
    setNodeVerticalSpacing(value: number) {
      this.nodeVerticalSpacing = value
    },
    setGroupHorizontalSpacing(value: number) {
      this.groupHorizontalSpacing = value
    },
    setGroupVerticalSpacing(value: number) {
      this.groupVerticalSpacing = value
    },
    setCyberpunkNodeGlow(value: boolean) {
      this.cyberpunkNodeGlow = value
    },
    setCyberpunkLinkGlow(value: boolean) {
      this.cyberpunkLinkGlow = value
    },
    setCyberpunkLinkGlowColor(value: string) {
      this.cyberpunkLinkGlowColor = value
    }
  }
})
