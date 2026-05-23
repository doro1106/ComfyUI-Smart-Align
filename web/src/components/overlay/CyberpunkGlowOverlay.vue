<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue"
import { getAdapter, getCurrentApp } from "@/services/adapter.service"
import { usePanelStore } from "@/stores/panel.store"
import type { AlignItem } from "@/core/types"

interface GlowRect {
  id: string
  x: number
  y: number
  width: number
  height: number
}

const panel = usePanelStore()
const rects = ref<GlowRect[]>([])
const linkGlowColor = computed(() => normalizeColor(panel.cyberpunkLinkGlowColor, "#00e5ff"))
const selectedIdsForLinkGlow = ref<Set<string>>(new Set())
const uiModalOpen = ref(false)

const COMFY_MODAL_SELECTORS = [
  '[role="dialog"]',
  '[aria-modal="true"]',
  ".p-dialog",
  ".p-dialog-mask",
  ".modal",
  ".comfy-modal",
  ".settings-container",
  ".settings-dialog"
]

let frame = 0
let patchFrame = 0
let patchedCanvas: any = null
let originalRenderLink: Function | null = null
const originalLinkColors = new Map<string, { link: any; color: unknown }>()

function canvasRect(app: any): DOMRect | null {
  const canvas = app?.canvas?.canvas ?? app?.canvasEl ?? document.querySelector("canvas")
  return canvas?.getBoundingClientRect?.() ?? null
}

function isElementVisible(element: Element): boolean {
  const rect = element.getBoundingClientRect()
  const style = window.getComputedStyle(element)
  return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden"
}

function detectComfyModalOpen(): boolean {
  return COMFY_MODAL_SELECTORS.some((selector) =>
    Array.from(document.querySelectorAll(selector)).some(
      (element) => !element.closest("#smart-align-root") && isElementVisible(element)
    )
  )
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

function itemToRect(app: any, item: AlignItem): GlowRect {
  const [x, y] = graphToScreen(app, item.x, item.y)
  const ds = app?.canvas?.ds
  const scale = Number(ds?.scale ?? app?.canvas?.scale ?? 1)
  return {
    id: item.locatorId,
    x,
    y,
    width: item.width * scale,
    height: item.height * scale
  }
}

function graphNodes(graph: any): any[] {
  const nodes = graph?._nodes ?? graph?.nodes ?? []
  return Array.isArray(nodes) ? nodes.filter(Boolean) : []
}

function graphLinks(graph: any): any[] {
  const linksMap = graph?.links
  const links: any[] = []
  if (Array.isArray(linksMap)) {
    links.push(...linksMap.filter((link) => link && typeof link === "object"))
  } else if (linksMap instanceof Map) {
    links.push(...Array.from(linksMap.values()).filter((link) => link && typeof link === "object"))
  } else if (linksMap && typeof linksMap === "object") {
    links.push(...Object.values(linksMap).filter((link) => link && typeof link === "object"))
  }

  const knownIds = new Set(links.map((link) => linkId(link)))
  for (const link of linksFromNodeSlots(graph)) {
    if (!knownIds.has(linkId(link))) {
      links.push(link)
      knownIds.add(linkId(link))
    }
  }

  return links
}

function linksFromNodeSlots(graph: any): any[] {
  const inputByLinkId = new Map<string, { nodeId: unknown; slot: number }>()
  for (const node of graphNodes(graph)) {
    const inputs = Array.isArray(node?.inputs) ? node.inputs : []
    inputs.forEach((input: any, slot: number) => {
      if (input?.link !== undefined && input?.link !== null) {
        inputByLinkId.set(String(input.link), { nodeId: node?.id, slot })
      }
    })
  }

  const derived: any[] = []
  for (const node of graphNodes(graph)) {
    const outputs = Array.isArray(node?.outputs) ? node.outputs : []
    outputs.forEach((output: any, slot: number) => {
      const outputLinks = Array.isArray(output?.links) ? output.links : []
      for (const id of outputLinks) {
        const target = inputByLinkId.get(String(id))
        if (!target) {
          continue
        }
        derived.push({
          id,
          origin_id: node?.id,
          origin_slot: slot,
          target_id: target.nodeId,
          target_slot: target.slot
        })
      }
    })
  }
  return derived
}

function normalizeColor(value: unknown, fallback: string): string {
  if (typeof value === "string") {
    const normalizedHex = normalizeHexColor(value)
    if (normalizedHex) {
      return normalizedHex
    }
    return isUsableCssColor(value) ? value : fallback
  }
  if (value && typeof value === "object") {
    const record = value as Record<string, any>
    return normalizeColor(record.value ?? record.color ?? record.target?.value ?? record.detail?.value, fallback)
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

function isUsableCssColor(value: string): boolean {
  if (!value || value === "[object Object]") {
    return false
  }
  if (typeof CSS !== "undefined" && CSS.supports?.("color", value)) {
    return true
  }
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)
}

function findNode(graph: any, id: unknown): any | null {
  const idText = String(id)
  return graph?.getNodeById?.(id) ?? graphNodes(graph).find((node) => String(node?.id) === idText) ?? null
}

function connectionPosition(app: any, node: any, isInput: boolean, slot: number): [number, number] | null {
  if (!node) {
    return null
  }

  const out = [0, 0]
  const position = node.getConnectionPos?.(isInput, slot, out) ?? out
  if (!position || !Number.isFinite(Number(position[0])) || !Number.isFinite(Number(position[1]))) {
    return null
  }
  return graphToScreen(app, Number(position[0]), Number(position[1]))
}

function selectedNodeIds(items: AlignItem[]): Set<string> {
  return new Set(items.filter((item) => item.type !== "group").map((item) => item.id))
}

function linkOriginId(link: any): unknown {
  return Array.isArray(link)
    ? link[1]
    : (link?.origin_id ?? link?.originId ?? link?.from_id ?? link?.fromId ?? link?.source_id ?? link?.sourceId)
}

function linkTargetId(link: any): unknown {
  return Array.isArray(link)
    ? link[3]
    : (link?.target_id ?? link?.targetId ?? link?.to_id ?? link?.toId ?? link?.destination_id ?? link?.destinationId)
}

function linkOriginSlot(link: any, graph: any): number {
  const raw = Array.isArray(link) ? link[2] : (link?.origin_slot ?? link?.originSlot ?? link?.from_slot ?? link?.fromSlot)
  return Number(raw ?? findOutputSlotByLinkId(findNode(graph, linkOriginId(link)), linkId(link)) ?? 0)
}

function linkTargetSlot(link: any, graph: any): number {
  const raw = Array.isArray(link) ? link[4] : (link?.target_slot ?? link?.targetSlot ?? link?.to_slot ?? link?.toSlot)
  return Number(raw ?? findInputSlotByLinkId(findNode(graph, linkTargetId(link)), linkId(link)) ?? 0)
}

function findOutputSlotByLinkId(node: any, id: string): number | null {
  const outputs = Array.isArray(node?.outputs) ? node.outputs : []
  const index = outputs.findIndex((output: any) => {
    const links = output?.links
    return Array.isArray(links) && links.some((link: unknown) => String(link) === id)
  })
  return index >= 0 ? index : null
}

function findInputSlotByLinkId(node: any, id: string): number | null {
  const inputs = Array.isArray(node?.inputs) ? node.inputs : []
  const index = inputs.findIndex((input: any) => String(input?.link) === id)
  return index >= 0 ? index : null
}

function linkId(link: any): string {
  return String(Array.isArray(link) ? link[0] : (link?.id ?? `${linkOriginId(link)}-${linkTargetId(link)}`))
}

function linkTouchesSelectedNode(link: any, selectedIds = selectedIdsForLinkGlow.value): boolean {
  return selectedIds.has(String(linkOriginId(link))) || selectedIds.has(String(linkTargetId(link)))
}

function restoreNativeLinkColors(activeIds = new Set<string>()) {
  for (const [id, entry] of originalLinkColors.entries()) {
    if (activeIds.has(id)) {
      continue
    }
    if (entry.color === undefined) {
      delete entry.link.color
      delete entry.link._color
    } else {
      entry.link.color = entry.color
      entry.link._color = entry.color
    }
    originalLinkColors.delete(id)
  }
}

function applyNativeLinkColor(app: any, selectedLinks: any[], color: string) {
  const activeIds = new Set(selectedLinks.map(linkId))
  restoreNativeLinkColors(activeIds)

  for (const link of selectedLinks) {
    const id = linkId(link)
    if (!originalLinkColors.has(id)) {
      originalLinkColors.set(id, { link, color: link?.color })
    }
    link.color = color
    link._color = color
    link.strokeStyle = color
    link.fgcolor = color
  }

  app?.canvas?.setDirty?.(true, true)
  app?.canvas?.setDirtyCanvas?.(true, true)
  app?.graph?.setDirtyCanvas?.(true, true)
}

function findRenderLinkCandidate(args: any[]): any | null {
  return (
    args.find((arg) => {
      if (!arg) {
        return false
      }
      if (Array.isArray(arg)) {
        return arg.length >= 5
      }
      return (
        typeof arg === "object" &&
        ("id" in arg ||
          "origin_id" in arg ||
          "originId" in arg ||
          "target_id" in arg ||
          "targetId" in arg ||
          "from_id" in arg ||
          "to_id" in arg)
      )
    }) ?? null
  )
}

function applyGlowContext(ctx: CanvasRenderingContext2D, color: string) {
  ctx.shadowColor = color
  ctx.shadowBlur = 16
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 0
}

function patchNativeRenderLink() {
  const app = getCurrentApp()
  const canvas = app?.canvas
  if (!canvas || patchedCanvas === canvas || typeof canvas.renderLink !== "function") {
    return
  }

  if (patchedCanvas && originalRenderLink) {
    patchedCanvas.renderLink = originalRenderLink
  }

  patchedCanvas = canvas
  originalRenderLink = canvas.renderLink
  canvas.renderLink = function patchedSmartAlignRenderLink(ctx: CanvasRenderingContext2D, ...args: any[]) {
    const link = findRenderLinkCandidate(args)
    if (!panel.cyberpunkLinkGlow || !link || !linkTouchesSelectedNode(link)) {
      return originalRenderLink?.apply(this, [ctx, ...args])
    }

    const color = linkGlowColor.value
    const colorArgIndex = args.length >= 6 ? 5 : -1
    const originalColorArg = colorArgIndex >= 0 ? args[colorArgIndex] : undefined
    if (colorArgIndex >= 0) {
      args[colorArgIndex] = color
    }

    ctx.save()
    applyGlowContext(ctx, color)
    try {
      return originalRenderLink?.apply(this, [ctx, ...args])
    } finally {
      ctx.restore()
      if (colorArgIndex >= 0) {
        args[colorArgIndex] = originalColorArg
      }
    }
  }
}

function ensureNativeRenderLinkPatch() {
  patchNativeRenderLink()
  patchFrame = window.requestAnimationFrame(ensureNativeRenderLinkPatch)
}

function updateOverlay() {
  try {
    uiModalOpen.value = detectComfyModalOpen()
    if (uiModalOpen.value) {
      selectedIdsForLinkGlow.value = new Set()
      restoreNativeLinkColors()
      rects.value = []
      frame = window.requestAnimationFrame(updateOverlay)
      return
    }

    const app = getCurrentApp()
    const adapter = getAdapter()
    const context = adapter.getActiveGraphContext()
    const selected = adapter.getSelectedItems(context)
    const selectedIds = selectedNodeIds(selected)
    selectedIdsForLinkGlow.value = selectedIds

    rects.value = panel.cyberpunkNodeGlow ? selected.map((item) => itemToRect(app, item)) : []
    if (panel.cyberpunkLinkGlow && context.graph) {
      const selectedLinks = graphLinks(context.graph).filter((link) => linkTouchesSelectedNode(link, selectedIds))

      applyNativeLinkColor(app, selectedLinks, linkGlowColor.value)
    } else {
      restoreNativeLinkColors()
    }
  } catch {
    selectedIdsForLinkGlow.value = new Set()
    restoreNativeLinkColors()
    rects.value = []
  }

  frame = window.requestAnimationFrame(updateOverlay)
}

onMounted(() => {
  patchFrame = window.requestAnimationFrame(ensureNativeRenderLinkPatch)
  frame = window.requestAnimationFrame(updateOverlay)
})

onUnmounted(() => {
  window.cancelAnimationFrame(patchFrame)
  window.cancelAnimationFrame(frame)
  if (patchedCanvas && originalRenderLink) {
    patchedCanvas.renderLink = originalRenderLink
  }
  restoreNativeLinkColors()
})
</script>

<template>
  <svg v-if="panel.cyberpunkNodeGlow && !uiModalOpen" class="sa-cyberpunk-overlay">
    <defs>
      <filter id="sa-cyberpunk-node-glow" x="-80%" y="-80%" width="260%" height="260%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#00e5ff" flood-opacity="0.95" />
        <feDropShadow dx="0" dy="0" stdDeviation="10" flood-color="#ff2bd6" flood-opacity="0.75" />
        <feDropShadow dx="0" dy="0" stdDeviation="18" flood-color="#ffe600" flood-opacity="0.45" />
      </filter>
    </defs>
    <rect
      v-for="rect in rects"
      :key="rect.id"
      class="sa-cyberpunk-node"
      :x="rect.x"
      :y="rect.y"
      :width="rect.width"
      :height="rect.height"
      rx="12"
      ry="12"
    />
  </svg>
</template>
