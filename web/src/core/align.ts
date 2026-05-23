import { boundingBox, toTransform } from "./geometry"
import type { AlignItem, AlignTransform } from "./types"

export function alignLeft(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetLeft = reverse
    ? Math.max(...items.map((item) => item.left))
    : Math.min(...items.map((item) => item.left))
  return items.map((item) => toTransform(item, { x: targetLeft }))
}

export function alignRight(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetRight = reverse
    ? Math.min(...items.map((item) => item.right))
    : Math.max(...items.map((item) => item.right))
  return items.map((item) => toTransform(item, { x: targetRight - item.width }))
}

export function alignTop(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetTop = reverse
    ? Math.max(...items.map((item) => item.top))
    : Math.min(...items.map((item) => item.top))
  return items.map((item) => toTransform(item, { y: targetTop }))
}

export function alignBottom(items: AlignItem[], reverse = false): AlignTransform[] {
  const targetBottom = reverse
    ? Math.min(...items.map((item) => item.bottom))
    : Math.max(...items.map((item) => item.bottom))
  return items.map((item) => toTransform(item, { y: targetBottom - item.height }))
}

export function alignHorizontalCenter(items: AlignItem[]): AlignTransform[] {
  const targetCenterX = boundingBox(items).centerX
  return items.map((item) => toTransform(item, { x: targetCenterX - item.width / 2 }))
}

export function alignVerticalCenter(items: AlignItem[]): AlignTransform[] {
  const targetCenterY = boundingBox(items).centerY
  return items.map((item) => toTransform(item, { y: targetCenterY - item.height / 2 }))
}
