import type { AlignItem, AlignTransform } from "./types"

export const MIN_NODE_WIDTH = 40
export const MIN_NODE_HEIGHT = 24

export function locatorId(graphId: string | null, nodeId: string | number): string {
  return graphId ? `${graphId}:${String(nodeId)}` : String(nodeId)
}

export function normalizeItem(input: {
  id: string | number
  graphId: string | null
  type?: AlignItem["type"]
  ref: unknown
  x: number
  y: number
  width: number
  height: number
  locked?: boolean
  collapsed?: boolean
}): AlignItem {
  const id = String(input.id)
  const width = Math.max(Number(input.width) || MIN_NODE_WIDTH, MIN_NODE_WIDTH)
  const height = Math.max(Number(input.height) || MIN_NODE_HEIGHT, MIN_NODE_HEIGHT)
  const x = Number(input.x) || 0
  const y = Number(input.y) || 0

  return {
    id,
    locatorId: locatorId(input.graphId, id),
    graphId: input.graphId,
    type: input.type ?? "node",
    ref: input.ref,
    x,
    y,
    width,
    height,
    left: x,
    right: x + width,
    top: y,
    bottom: y + height,
    centerX: x + width / 2,
    centerY: y + height / 2,
    locked: input.locked,
    collapsed: input.collapsed
  }
}

export function toTransform(item: AlignItem, patch: Partial<AlignTransform>): AlignTransform {
  return {
    locatorId: item.locatorId,
    x: patch.x ?? item.x,
    y: patch.y ?? item.y,
    width: Math.max(patch.width ?? item.width, MIN_NODE_WIDTH),
    height: Math.max(patch.height ?? item.height, MIN_NODE_HEIGHT)
  }
}

export function boundingBox(items: AlignItem[]) {
  const left = Math.min(...items.map((item) => item.left))
  const right = Math.max(...items.map((item) => item.right))
  const top = Math.min(...items.map((item) => item.top))
  const bottom = Math.max(...items.map((item) => item.bottom))

  return {
    left,
    right,
    top,
    bottom,
    width: right - left,
    height: bottom - top,
    centerX: left + (right - left) / 2,
    centerY: top + (bottom - top) / 2
  }
}
