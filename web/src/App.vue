<script setup lang="ts">
import { onMounted, onUnmounted } from "vue"
import AlignFloatingPanel from "./components/align/AlignFloatingPanel.vue"
import CyberpunkGlowOverlay from "./components/overlay/CyberpunkGlowOverlay.vue"
import { getAdapter, getCurrentApp } from "./services/adapter.service"
import { usePanelStore } from "./stores/panel.store"

const panel = usePanelStore()
const PANEL_WIDTH = 386
const PANEL_HEIGHT = 356
const PANEL_GAP = 14
const VIEWPORT_MARGIN = 8

function canvasRect(app: any): DOMRect | null {
  const canvas = app?.canvas?.canvas ?? app?.canvasEl ?? document.querySelector("canvas")
  return canvas?.getBoundingClientRect?.() ?? null
}

function graphToScreen(app: any, x: number, y: number): [number, number] {
  const rect = canvasRect(app)
  const ds = app?.canvas?.ds
  const scale = Number(ds?.scale ?? app?.canvas?.scale ?? 1)
  const offset = ds?.offset ?? app?.canvas?.offset ?? [0, 0]
  const left = rect?.left ?? 0
  const top = rect?.top ?? 0
  return [left + (x + Number(offset?.[0] ?? 0)) * scale, top + (y + Number(offset?.[1] ?? 0)) * scale]
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

function positionPanelNearSelection() {
  try {
    const app = getCurrentApp()
    const adapter = getAdapter()
    const context = adapter.getActiveGraphContext()
    const selected = adapter.getSelectedItems(context)
    if (selected.length < 1) {
      return
    }

    const scale = Number(app?.canvas?.ds?.scale ?? app?.canvas?.scale ?? 1)
    const left = Math.min(...selected.map((item) => graphToScreen(app, item.left, item.top)[0]))
    const top = Math.min(...selected.map((item) => graphToScreen(app, item.left, item.top)[1]))
    const right = Math.max(...selected.map((item) => graphToScreen(app, item.right, item.bottom)[0]))
    const bottom = Math.max(...selected.map((item) => graphToScreen(app, item.right, item.bottom)[1]))

    const maxX = window.innerWidth - PANEL_WIDTH - VIEWPORT_MARGIN
    const maxY = window.innerHeight - PANEL_HEIGHT - VIEWPORT_MARGIN
    const rightX = right + PANEL_GAP
    const leftX = left - PANEL_WIDTH - PANEL_GAP
    const x = rightX <= maxX ? rightX : leftX >= VIEWPORT_MARGIN ? leftX : clamp(rightX, VIEWPORT_MARGIN, maxX)
    const y = clamp(top + (bottom - top) / 2 - PANEL_HEIGHT / 2, VIEWPORT_MARGIN, maxY)

    panel.setPosition(Math.round(x), Math.round(y))
  } catch (error) {
    console.warn("[SmartAlign] failed to position panel near selection", error)
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Alt") {
    panel.setAltPressed(true)
  }
  if (event.key === "Escape") {
    panel.closeAll()
  }
}

function onKeyup(event: KeyboardEvent) {
  if (event.key === "Alt") {
    panel.setAltPressed(false)
  }
}

function togglePanel() {
  if (!panel.isAlignPanelOpen) {
    positionPanelNearSelection()
  }
  panel.toggleAlignPanel()
}

function openPanel() {
  positionPanelNearSelection()
  panel.openAlignPanel()
}

function closePanel() {
  panel.closeAll()
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown)
  window.addEventListener("keyup", onKeyup)
  window.addEventListener("smart-align:toggle-panel", togglePanel)
  window.addEventListener("smart-align:open-panel", openPanel)
  window.addEventListener("smart-align:close-panel", closePanel)
})

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown)
  window.removeEventListener("keyup", onKeyup)
  window.removeEventListener("smart-align:toggle-panel", togglePanel)
  window.removeEventListener("smart-align:open-panel", openPanel)
  window.removeEventListener("smart-align:close-panel", closePanel)
})
</script>

<template>
  <CyberpunkGlowOverlay />
  <AlignFloatingPanel v-if="panel.isAlignPanelOpen" />
</template>
