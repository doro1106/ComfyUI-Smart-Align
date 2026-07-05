// 引入画布适配器类型，保证新旧画布使用同一套整理规则。
import type { ComfyAdapter } from "@/adapters/BaseAdapter"
// 引入对齐对象和当前画布信息的类型。
import type { AlignItem, GraphContext } from "@/core/types"

// 描述整理完成后的顶层对象和组内节点。
export interface EffectiveSelection {
  // 这些对象会真正参与对齐和分布计算。
  items: AlignItem[]
  // 这些节点只跟随所属组移动，不单独参与计算。
  groupChildren: AlignItem[]
}

// 把 ComfyUI 返回的原始选择整理成“组框作为整体”的选择结果。
export function resolveEffectiveSelection(
  // 当前使用的 ComfyUI 画布适配器。
  adapter: ComfyAdapter,
  // 当前工作流或子图信息。
  context: GraphContext,
  // ComfyUI 原始返回的已选对象。
  selected: AlignItem[]
): EffectiveSelection {
  // 单独找出所有已选组框。
  const groups = selected.filter((item) => item.type === "group")
  // 查询每个已选组框中的全部节点。
  const groupChildren = adapter.getGroupChildren?.(context, groups) ?? []
  // 用唯一编号快速判断节点是否属于已选组框。
  const childLocatorIds = new Set(groupChildren.map((item) => item.locatorId))
  // 去掉组内节点，同时保留组框和真正的独立节点。
  const items = selected.filter((item) => item.type === "group" || !childLocatorIds.has(item.locatorId))
  // 保存 ComfyUI 明确放进原始选择列表的普通节点。
  const explicitlySelectedNodes = selected.filter((item) => item.type !== "group")

  // 只剩一个自动组框，但原始列表有多个节点时，说明用户实际在操作组内节点。
  if (items.length < 2 && explicitlySelectedNodes.length >= 2) {
    // 此时直接操作明确选择的节点，不能把它们误删成一个组框。
    return { items: explicitlySelectedNodes, groupChildren: [] }
  }

  // 返回给命令执行和间距判断共同使用。
  return { items, groupChildren }
}
