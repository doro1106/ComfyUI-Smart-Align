import {
  alignBottom,
  alignHorizontalCenter,
  alignLeft,
  alignRight,
  alignTop,
  alignVerticalCenter
} from "./align"
import { distributeHorizontal, distributeHorizontalTop, distributeVertical } from "./distribute"
import {
  stretchBottom,
  stretchHorizontal,
  stretchLeft,
  stretchRight,
  stretchTop,
  stretchVertical
} from "./stretch"
import type { AlignAction, AlignItem, AlignTransform, ExecuteOptions } from "./types"

export function computeTransforms(
  action: AlignAction,
  items: AlignItem[],
  options: ExecuteOptions = {}
): AlignTransform[] {
  const reverse = Boolean(options.reverse)
  const spacing = options.spacing ?? 32

  switch (action) {
    case "align-left":
      return alignLeft(items, reverse)
    case "align-right":
      return alignRight(items, reverse)
    case "align-top":
      return alignTop(items, reverse)
    case "align-bottom":
      return alignBottom(items, reverse)
    case "align-horizontal-center":
      return alignHorizontalCenter(items)
    case "align-vertical-center":
      return alignVerticalCenter(items)
    case "distribute-horizontal":
      return distributeHorizontal(items, spacing)
    case "distribute-horizontal-top":
      return distributeHorizontalTop(items, spacing)
    case "distribute-vertical":
      return distributeVertical(items, spacing)
    case "stretch-left":
      return stretchLeft(items, reverse)
    case "stretch-right":
      return stretchRight(items, reverse)
    case "stretch-top":
      return stretchTop(items, reverse)
    case "stretch-bottom":
      return stretchBottom(items, reverse)
    case "stretch-horizontal":
      return stretchHorizontal(items, reverse)
    case "stretch-vertical":
      return stretchVertical(items, reverse)
  }
}
