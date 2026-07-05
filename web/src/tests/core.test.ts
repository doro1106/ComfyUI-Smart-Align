import { describe, expect, it } from "vitest"
import { alignLeft, alignRight } from "@/core/align"
import { distributeHorizontal, distributeHorizontalTop, distributeVertical } from "@/core/distribute"
import { locatorId, normalizeItem } from "@/core/geometry"
import { stretchHorizontal, stretchLeft, stretchVertical } from "@/core/stretch"
import { GraphAdapter } from "@/adapters/GraphAdapter"
import { CanvasV2Adapter } from "@/adapters/CanvasV2Adapter"
import { applyNodeTransform } from "@/adapters/graph-utils"
import { resolveEffectiveSelection } from "@/services/selection.service"
import type { AlignItemType } from "@/core/types"
import { CommandService } from "@/services/command.service"

function item(
  id: string,
  graphId: string | null,
  x: number,
  y: number,
  width: number,
  height: number,
  type: AlignItemType = "node"
) {
  return normalizeItem({ id, graphId, ref: {}, x, y, width, height, type })
}

function v2Node(id: string, selected = false) {
  return {
    id,
    selected,
    position: { x: 10, y: 20 },
    dimensions: { width: 120, height: 80 }
  }
}

function selectedV2Ids(app: any): string[] {
  const adapter = new CanvasV2Adapter(app)
  return adapter.getSelectedItems(adapter.getActiveGraphContext()).map((item) => item.id)
}

describe("core geometry operations", () => {
  it("treats selected groups as whole objects and excludes their selected children", () => {
    // 创建两个组框、两个组内节点和一个独立节点。
    const groupA = item("group-a", null, 0, 0, 300, 200, "group")
    const groupB = item("group-b", null, 500, 100, 300, 200, "group")
    const childA = item("child-a", null, 20, 30, 80, 40)
    const childB = item("child-b", null, 540, 140, 80, 40)
    const standalone = item("standalone", null, 900, 50, 100, 60)
    const selected = [groupA, childA, groupB, childB, standalone]
    const adapter = {
      // 返回两个已选组框中的内部节点。
      getGroupChildren: () => [childA, childB]
    }

    // 整理 ComfyUI 返回的原始选择结果。
    const result = resolveEffectiveSelection(adapter as any, {} as any, selected)

    // 组内节点不能单独参与对齐，独立节点必须保留。
    expect(result.items.map((entry) => entry.id)).toEqual(["group-a", "group-b", "standalone"])
    expect(result.groupChildren.map((entry) => entry.id)).toEqual(["child-a", "child-b"])
  })

  it("keeps explicitly selected child nodes when one automatic group would leave only one item", () => {
    // 模拟 ComfyUI 选中三个组内节点时，同时上报一个外层组框。
    const group = item("group-a", null, 0, 0, 300, 500, "group")
    const childA = item("child-a", null, 20, 30, 80, 40)
    const childB = item("child-b", null, 20, 120, 100, 60)
    const childC = item("child-c", null, 20, 240, 120, 80)
    const selected = [group, childA, childB, childC]
    const adapter = {
      // 外层组包含这三个被明确选中的节点。
      getGroupChildren: () => [childA, childB, childC]
    }

    // 整理 ComfyUI 返回的选择结果。
    const result = resolveEffectiveSelection(adapter as any, {} as any, selected)

    // 只有一个自动组框时，应保留三个明确选择的节点供按钮处理。
    expect(result.items.map((entry) => entry.id)).toEqual(["child-a", "child-b", "child-c"])
    expect(result.groupChildren).toEqual([])
  })

  it("computes alignment only for group boxes while snapshotting their children", () => {
    // 创建两个组框和各自的一个内部节点。
    const groupA = item("group-a", null, 0, 0, 300, 200, "group")
    const groupB = item("group-b", null, 500, 100, 300, 200, "group")
    const childA = item("child-a", null, 20, 30, 80, 40)
    const childB = item("child-b", null, 540, 140, 80, 40)
    // 保存命令实际传给适配器的对象。
    let appliedItems: string[] = []
    let appliedTransforms: string[] = []
    let snapshotItems: string[] = []
    const adapter = {
      getActiveGraphContext: () => ({}),
      getSelectedItems: () => [groupA, childA, groupB, childB],
      getGroupChildren: () => [childA, childB],
      createSnapshot: (_context: any, items: any[]) => {
        snapshotItems = items.map((entry) => entry.id)
        return { id: "snapshot", graphId: null, isRoot: true, createdAt: 0, items: [] }
      },
      applyTransformsToItems: (_context: any, items: any[], transforms: any[]) => {
        appliedItems = items.map((entry) => entry.id)
        appliedTransforms = transforms.map((entry) => entry.locatorId)
        return transforms.length
      },
      refresh: () => undefined,
      showToast: () => undefined
    }

    // 执行左对齐。
    new CommandService(adapter as any).execute("align-left")

    // 只有组框参与计算，组内节点只进入撤销记录。
    expect(appliedItems).toEqual(["group-a", "group-b"])
    expect(appliedTransforms).toEqual(["group-a", "group-b"])
    expect(snapshotItems).toEqual(["group-a", "group-b", "child-a", "child-b"])
  })

  it("does not arrange children when only one group is selected", () => {
    // 创建一个组框和两个内部节点。
    const group = item("group-a", null, 0, 0, 300, 200, "group")
    const childA = item("child-a", null, 20, 30, 80, 40)
    const childB = item("child-b", null, 140, 60, 80, 40)
    // 记录是否错误执行了节点移动。
    let applied = false
    let warning = ""
    const adapter = {
      getActiveGraphContext: () => ({}),
      getSelectedItems: () => [group],
      getGroupChildren: () => [childA, childB],
      createSnapshot: () => ({ id: "snapshot", graphId: null, isRoot: true, createdAt: 0, items: [] }),
      applyTransformsToItems: () => {
        applied = true
        return 1
      },
      refresh: () => undefined,
      showToast: (message: string) => {
        warning = message
      }
    }

    // 单个组框不能触发组内节点排列。
    new CommandService(adapter as any).execute("align-left")

    // 命令应停止并给出选择数量提示。
    expect(applied).toBe(false)
    expect(warning).toContain("2")
  })

  it("aligns left and reverses target with Alt behavior", () => {
    const items = [item("1", null, 10, 0, 100, 50), item("2", null, 40, 20, 120, 50)]

    expect(alignLeft(items).map((transform) => transform.x)).toEqual([10, 10])
    expect(alignLeft(items, true).map((transform) => transform.x)).toEqual([40, 40])
  })

  it("aligns right and reverses target with Alt behavior", () => {
    const items = [item("1", null, 10, 0, 100, 50), item("2", null, 40, 20, 120, 50)]

    expect(alignRight(items).map((transform) => transform.x)).toEqual([60, 40])
    expect(alignRight(items, true).map((transform) => transform.x)).toEqual([10, -10])
  })

  it("distributes horizontally with fixed spacing", () => {
    const items = [
      item("1", null, 0, 0, 50, 30),
      item("2", null, 200, 0, 50, 30),
      item("3", null, 400, 0, 50, 30)
    ]

    expect(distributeHorizontal(items, 20).map((transform) => transform.x)).toEqual([0, 70, 140])
  })

  it("distributes horizontally with fixed spacing and aligns top", () => {
    const items = [
      item("1", null, 100, 40, 50, 30),
      item("2", null, 300, 10, 80, 30),
      item("3", null, 600, 80, 60, 30)
    ]

    expect(distributeHorizontalTop(items, 50).map((transform) => [transform.x, transform.y])).toEqual([
      [100, 10],
      [200, 10],
      [330, 10]
    ])
  })

  it("distributes vertically with fixed spacing and aligns left", () => {
    const items = [
      item("1", null, 30, 0, 50, 30),
      item("2", null, 20, 200, 50, 40),
      item("3", null, 40, 400, 50, 60)
    ]

    expect(distributeVertical(items, 50).map((transform) => [transform.x, transform.y])).toEqual([
      [20, 0],
      [20, 80],
      [20, 170]
    ])
  })

  it("stretches left with minimum size protection", () => {
    const items = [item("1", null, 50, 0, 100, 50), item("2", null, 120, 0, 100, 50)]

    expect(stretchLeft(items).map((transform) => [transform.x, transform.width])).toEqual([
      [50, 100],
      [50, 170]
    ])
  })

  it("stretches horizontally by matching the target node width without moving nodes", () => {
    const items = [item("1", null, 20, 0, 80, 50), item("2", null, 200, 0, 140, 50)]

    expect(stretchHorizontal(items).map((transform) => [transform.x, transform.width])).toEqual([
      [20, 140],
      [200, 140]
    ])
    expect(stretchHorizontal(items, true).map((transform) => [transform.x, transform.width])).toEqual([
      [20, 80],
      [200, 80]
    ])
  })

  it("stretches vertically by matching the target node height without moving nodes", () => {
    const items = [item("1", null, 20, 10, 80, 50), item("2", null, 200, 120, 140, 90)]

    expect(stretchVertical(items).map((transform) => [transform.y, transform.height])).toEqual([
      [10, 90],
      [120, 90]
    ])
    expect(stretchVertical(items, true).map((transform) => [transform.y, transform.height])).toEqual([
      [10, 50],
      [120, 50]
    ])
  })

  it("uses graph locator IDs to avoid subgraph node id collisions", () => {
    expect(locatorId(null, 12)).toBe("12")
    expect(locatorId("graph-a", 12)).toBe("graph-a:12")
    expect(item("12", "graph-a", 0, 0, 100, 50).locatorId).not.toBe(
      item("12", "graph-b", 0, 0, 100, 50).locatorId
    )
  })

  it("assigns LiteGraph pos and size through property setters for ComfyUI 2.0", () => {
    let posSetterCalls = 0
    let sizeSetterCalls = 0
    let pos = [10, 20]
    let size = [120, 80]
    const node = {
      get pos() {
        return pos
      },
      set pos(value: number[]) {
        posSetterCalls += 1
        pos = value
      },
      get size() {
        return size
      },
      set size(value: number[]) {
        sizeSetterCalls += 1
        size = value
      }
    }

    applyNodeTransform(node, {
      locatorId: "node-1",
      x: 40,
      y: 60,
      width: 220,
      height: 140
    })

    expect(posSetterCalls).toBeGreaterThan(0)
    expect(sizeSetterCalls).toBeGreaterThan(0)
    expect(pos).toEqual([40, 60])
    expect(size).toEqual([220, 140])
  })

  it("moves nodes inside a group by the same delta as the group", () => {
    const child = { id: "node-1", pos: [20, 30], size: [80, 40] }

    applyNodeTransform(child, {
      locatorId: "node-1",
      x: 70,
      y: 90,
      width: 80,
      height: 40
    })

    expect(child.pos).toEqual([70, 90])
  })

  it("moves selected child nodes with a selected group", () => {
    const group = {
      id: "group-1",
      bounding: [0, 0, 200, 160],
      selected: true
    }
    const child = {
      id: "node-1",
      pos: [20, 30],
      size: [80, 40],
      selected: true
    }
    const graph = {
      _nodes: [child],
      _groups: [group],
      setDirtyCanvas() {},
      change() {}
    }
    const adapter = new GraphAdapter({ graph, canvas: { graph } })
    const context = adapter.getActiveGraphContext()
    const items = adapter.getSelectedItems(context)

    adapter.applyTransformsToItems(context, items, [
      { locatorId: "group-1", x: 50, y: 60, width: 200, height: 160 },
      { locatorId: "node-1", x: 20, y: 30, width: 80, height: 40 }
    ])

    expect(group.bounding).toEqual([50, 60, 200, 160])
    expect(child.pos).toEqual([70, 90])
    expect(child.size).toEqual([80, 40])
  })

  it("keeps locked LiteGraph children inside a moving group", () => {
    // 锁定节点仍然属于组整体。
    const child = { id: "node-locked", pos: [20, 30], size: [80, 40], locked: true }
    const group = { id: "group-1", bounding: [0, 0, 200, 160], selected: true, _nodes: [child] }
    const graph = { _nodes: [child], _groups: [group], setDirtyCanvas() {}, change() {} }
    const adapter = new GraphAdapter({ graph, canvas: { graph } })
    const context = adapter.getActiveGraphContext()
    const groups = adapter.getSelectedItems(context)

    // 查询组内节点并移动组框。
    expect(adapter.getGroupChildren(context, groups).map((entry) => entry.id)).toEqual(["node-locked"])
    adapter.applyTransformsToItems(context, groups, [
      { locatorId: "group-1", x: 50, y: 60, width: 200, height: 160 }
    ])

    // 锁定节点应增加与组框相同的移动距离。
    expect(child.pos).toEqual([70, 90])
  })

  it("merges singular and plural selected group collections", () => {
    // 模拟 ComfyUI 同时保存当前组和全部已选组的情况。
    const groupA = { id: "group-a", bounding: [0, 0, 200, 160] }
    const groupB = { id: "group-b", bounding: [400, 100, 200, 160] }
    const graph = { _nodes: [], _groups: [groupA, groupB] }
    const canvas = {
      graph,
      selected_group: groupA,
      selected_groups: [groupA, groupB]
    }
    const adapter = new GraphAdapter({ graph, canvas })

    // 两个已选组都必须进入插件选择结果。
    expect(adapter.getSelectedItems(adapter.getActiveGraphContext()).map((entry) => entry.id)).toEqual([
      "group-a",
      "group-b"
    ])
  })

  it("restores LiteGraph group and child positions after selection is cleared", () => {
    // 创建 LiteGraph 组框和内部节点。
    const child = { id: "child-1", pos: [20, 30], size: [80, 40] }
    const group = { id: "group-1", bounding: [0, 0, 200, 160], selected: true, _nodes: [child] }
    const graph = { _nodes: [child], _groups: [group], setDirtyCanvas() {}, change() {} }
    const canvas = { graph, selected_group: group as any }
    const adapter = new GraphAdapter({ graph, canvas })
    const context = adapter.getActiveGraphContext()
    const groups = adapter.getSelectedItems(context)
    const children = adapter.getGroupChildren(context, groups)
    // 保存完整撤销记录后移动整个组。
    const snapshot = adapter.createSnapshot(context, [...groups, ...children])
    adapter.applyTransformsToItems(context, groups, [
      { locatorId: "group-1", x: 50, y: 60, width: 200, height: 160 }
    ])
    // 清除选择后执行撤销。
    group.selected = false
    canvas.selected_group = null
    adapter.restoreSnapshot(snapshot)

    // 组框和内部节点必须恢复原位置。
    expect(group.bounding).toEqual([0, 0, 200, 160])
    expect(child.pos).toEqual([20, 30])
  })

  it("moves locked ComfyUI 2.0 group children by the group delta", () => {
    // 创建 ComfyUI 2.0 包装的真实节点和组框。
    const liteChild = { id: "child-1", pos: [20, 30], size: [80, 40], locked: true }
    const child = {
      id: "child-1",
      position: { x: 20, y: 30 },
      dimensions: { width: 80, height: 40 },
      data: { node: liteChild, locked: true }
    }
    const liteGroup = { id: "group-1", _nodes: [liteChild] }
    const group = {
      id: "group-1",
      type: "group",
      selected: true,
      position: { x: 0, y: 0 },
      dimensions: { width: 200, height: 160 },
      data: { node: liteGroup }
    }
    const nodes = [group, child]
    const adapter = new CanvasV2Adapter({ nodeStore: { nodes } })
    const context = adapter.getActiveGraphContext()
    const groups = adapter.getSelectedItems(context)

    // 组内节点列表必须包含锁定节点。
    expect(adapter.getGroupChildren(context, groups).map((entry) => entry.id)).toEqual(["child-1"])
    // 只给组框计算新位置。
    adapter.applyTransformsToItems(context, groups, [
      { locatorId: "group-1", x: 50, y: 60, width: 200, height: 160 }
    ])

    // 包装节点和真实节点都应整体平移，大小保持不变。
    expect(child.position).toEqual({ x: 70, y: 90 })
    expect(liteChild.pos).toEqual([70, 90])
    expect(liteChild.size).toEqual([80, 40])
  })

  it("restores ComfyUI 2.0 group and child positions after selection is cleared", () => {
    // 创建一个组框和一个非父子绑定的内部节点。
    const liteChild = { id: "child-1", pos: [20, 30], size: [80, 40] }
    const child = {
      id: "child-1",
      position: { x: 20, y: 30 },
      dimensions: { width: 80, height: 40 },
      data: { node: liteChild }
    }
    const group = {
      id: "group-1",
      type: "group",
      selected: true,
      position: { x: 0, y: 0 },
      dimensions: { width: 200, height: 160 },
      data: { node: { id: "group-1", _nodes: [liteChild] } }
    }
    const nodeStore = { nodes: [group, child] }
    const adapter = new CanvasV2Adapter({ nodeStore })
    const context = adapter.getActiveGraphContext()
    const groups = adapter.getSelectedItems(context)
    const children = adapter.getGroupChildren(context, groups)
    // 在移动前保存组框和内部节点。
    const snapshot = adapter.createSnapshot(context, [...groups, ...children])

    // 移动组框后清除选择状态。
    adapter.applyTransformsToItems(context, groups, [
      { locatorId: "group-1", x: 50, y: 60, width: 200, height: 160 }
    ])
    group.selected = false
    // 撤销必须按工作流中的编号查找对象，不能依赖当前选择。
    adapter.restoreSnapshot(snapshot)

    // 组框和内部节点都恢复原位置。
    expect(nodeStore.nodes.find((node) => node.id === "group-1")?.position).toEqual({ x: 0, y: 0 })
    expect(nodeStore.nodes.find((node) => node.id === "child-1")?.position).toEqual({ x: 20, y: 30 })
    expect(liteChild.pos).toEqual([20, 30])
  })

  it("reads ComfyUI 2.0 selection from nodeStore node flags", () => {
    const nodes = [v2Node("1", true), v2Node("2", true), v2Node("3", false)]

    expect(selectedV2Ids({ nodeStore: { nodes } })).toEqual(["1", "2"])
  })

  it("reads ComfyUI 2.0 selection from selectedNodes arrays", () => {
    const nodes = [v2Node("1"), v2Node("2"), v2Node("3")]

    expect(selectedV2Ids({ vueFlow: { nodes, selectedNodes: [nodes[0], nodes[1]] } })).toEqual(["1", "2"])
  })

  it("reads ComfyUI 2.0 selection from selected_nodes object maps", () => {
    const nodes = [v2Node("1"), v2Node("2"), v2Node("3")]

    expect(selectedV2Ids({ canvas: { nodeStore: { nodes }, selected_nodes: { 1: true, 2: true } } })).toEqual([
      "1",
      "2"
    ])
  })

  it("reads ComfyUI 2.0 selection from node lookup maps", () => {
    const lookupNode = v2Node("1", true)
    const internalNode = { ...v2Node("2"), isSelected: true }
    const nodeStore = {
      nodeLookup: new Map([["1", lookupNode]]),
      nodeInternals: new Map([["2", internalNode]])
    }

    expect(selectedV2Ids({ nodeStore })).toEqual(["1", "2"])
  })

  it("uses ComfyUI 2.0 object node sizes for vertical spacing", () => {
    const nodes = [
      {
        id: "1",
        selected: true,
        position: { x: 100, y: 20 },
        data: { node: { size: { width: 180, height: 160 } } }
      },
      {
        id: "2",
        selected: true,
        position: { x: 120, y: 260 },
        data: { node: { size: { width: 180, height: 120 } } }
      }
    ]
    const adapter = new CanvasV2Adapter({ nodeStore: { nodes } })
    const items = adapter.getSelectedItems(adapter.getActiveGraphContext())

    expect(items.map((item) => item.height)).toEqual([160, 120])
    expect(distributeVertical(items, 50).map((transform) => transform.y)).toEqual([20, 230])
  })

})
