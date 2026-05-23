import type { AlignItem } from "@/core/types"

export interface GuideLine {
  startX: number
  startY: number
  endX: number
  endY: number
  type: "horizontal" | "vertical"
}

const ALIGN_TOLERANCE = 8

export function detectAlignments(
  draggedNode: AlignItem,
  otherNodes: AlignItem[]
): GuideLine[] {
  const lines: GuideLine[] = []

  for (const other of otherNodes) {
    if (other.id === draggedNode.id) continue
    if (other.type === "group") continue

    checkVerticalLine(draggedNode.left, other.left, draggedNode, other, lines)
    checkVerticalLine(draggedNode.right, other.right, draggedNode, other, lines)
    checkVerticalLine(draggedNode.left, other.right, draggedNode, other, lines)
    checkVerticalLine(draggedNode.right, other.left, draggedNode, other, lines)
    checkVerticalLine(
      draggedNode.left + draggedNode.width / 2,
      other.left + other.width / 2,
      draggedNode,
      other,
      lines
    )

    checkHorizontalLine(draggedNode.top, other.top, draggedNode, other, lines)
    checkHorizontalLine(draggedNode.bottom, other.bottom, draggedNode, other, lines)
    checkHorizontalLine(draggedNode.top, other.bottom, draggedNode, other, lines)
    checkHorizontalLine(draggedNode.bottom, other.top, draggedNode, other, lines)
    checkHorizontalLine(
      draggedNode.top + draggedNode.height / 2,
      other.top + other.height / 2,
      draggedNode,
      other,
      lines
    )
  }

  return lines
}

function checkVerticalLine(
  x1: number,
  x2: number,
  dragged: AlignItem,
  other: AlignItem,
  lines: GuideLine[]
): void {
  if (Math.abs(x1 - x2) > ALIGN_TOLERANCE) return

  const startY = Math.min(dragged.top, other.top)
  const endY = Math.max(dragged.bottom, other.bottom)

  lines.push({
    startX: x1,
    startY,
    endX: x1,
    endY,
    type: "vertical"
  })
}

function checkHorizontalLine(
  y1: number,
  y2: number,
  dragged: AlignItem,
  other: AlignItem,
  lines: GuideLine[]
): void {
  if (Math.abs(y1 - y2) > ALIGN_TOLERANCE) return

  const startX = Math.min(dragged.left, other.left)
  const endX = Math.max(dragged.right, other.right)

  lines.push({
    startX,
    startY: y1,
    endX,
    endY: y1,
    type: "horizontal"
  })
}
