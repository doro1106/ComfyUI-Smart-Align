import { MIN_NODE_HEIGHT, MIN_NODE_WIDTH, toTransform } from "./geometry"
import type { AlignItem, AlignTransform } from "./types"

export function stretchLeft(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetLeft = reverse
    ? Math.max(...items.map((item) => item.left))
    : Math.min(...items.map((item) => item.left))

  return items.map((item) => {
    const newWidth = Math.max(item.right - targetLeft, MIN_NODE_WIDTH)
    return toTransform(item, { x: item.right - newWidth, width: newWidth })
  })
}

export function stretchRight(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetRight = reverse
    ? Math.min(...items.map((item) => item.right))
    : Math.max(...items.map((item) => item.right))

  return items.map((item) => toTransform(item, { width: Math.max(targetRight - item.left, MIN_NODE_WIDTH) }))
}

export function stretchTop(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetTop = reverse
    ? Math.max(...items.map((item) => item.top))
    : Math.min(...items.map((item) => item.top))

  return items.map((item) => {
    const newHeight = Math.max(item.bottom - targetTop, MIN_NODE_HEIGHT)
    return toTransform(item, { y: item.bottom - newHeight, height: newHeight })
  })
}

export function stretchBottom(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetBottom = reverse
    ? Math.min(...items.map((item) => item.bottom))
    : Math.max(...items.map((item) => item.bottom))

  return items.map((item) => toTransform(item, { height: Math.max(targetBottom - item.top, MIN_NODE_HEIGHT) }))
}

export function stretchHorizontal(items: AlignItem[], reverse = false): AlignTransform[] {
  const target = [...items].sort((a, b) => (reverse ? a.width - b.width : b.width - a.width))[0]
  return items.map((item) => toTransform(item, { width: target.width }))
}

export function stretchVertical(items: AlignItem[], reverse = false): AlignTransform[] {
  const target = [...items].sort((a, b) => (reverse ? a.height - b.height : b.height - a.height))[0]
  return items.map((item) => toTransform(item, { height: target.height }))
}
