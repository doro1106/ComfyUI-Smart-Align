import { toTransform } from "./geometry"
import type { AlignItem, AlignTransform } from "./types"

export function distributeHorizontal(items: AlignItem[], spacing = 32): AlignTransform[] {
  const sorted = [...items].sort((a, b) => a.x - b.x || a.y - b.y)
  if (sorted.length < 2) {
    return sorted.map((item) => toTransform(item, {}))
  }

  let cursorX = sorted[0].x
  return sorted.map((item, index) => {
    if (index === 0) {
      return toTransform(item, {})
    }

    const previous = sorted[index - 1]
    cursorX += previous.width + spacing
    return toTransform(item, { x: cursorX })
  })
}

export function distributeHorizontalTop(items: AlignItem[], spacing = 32): AlignTransform[] {
  const sorted = [...items].sort((a, b) => a.x - b.x || a.y - b.y)
  const targetTop = Math.min(...items.map((item) => item.top))
  if (sorted.length < 2) {
    return sorted.map((item) => toTransform(item, { y: targetTop }))
  }

  let cursorX = sorted[0].x
  return sorted.map((item, index) => {
    if (index === 0) {
      return toTransform(item, { y: targetTop })
    }

    const previous = sorted[index - 1]
    cursorX += previous.width + spacing
    return toTransform(item, { x: cursorX, y: targetTop })
  })
}

export function distributeVertical(items: AlignItem[], spacing = 32): AlignTransform[] {
  const sorted = [...items].sort((a, b) => a.y - b.y || a.x - b.x)
  const targetLeft = Math.min(...items.map((item) => item.left))
  if (sorted.length < 2) {
    return sorted.map((item) => toTransform(item, { x: targetLeft }))
  }

  let cursorY = sorted[0].y
  return sorted.map((item, index) => {
    if (index === 0) {
      return toTransform(item, { x: targetLeft })
    }

    const previous = sorted[index - 1]
    cursorY += previous.height + spacing
    return toTransform(item, { x: targetLeft, y: cursorY })
  })
}
