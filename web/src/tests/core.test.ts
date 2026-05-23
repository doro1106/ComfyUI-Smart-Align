import { describe, expect, it } from "vitest"
import { alignLeft, alignRight } from "@/core/align"
import { distributeHorizontal, distributeHorizontalTop, distributeVertical } from "@/core/distribute"
import { locatorId, normalizeItem } from "@/core/geometry"
import { stretchHorizontal, stretchLeft, stretchVertical } from "@/core/stretch"
import { GraphAdapter } from "@/adapters/GraphAdapter"
import { CanvasV2Adapter } from "@/adapters/CanvasV2Adapter"
import { applyNodeTransform } from "@/adapters/graph-utils"

function item(id: string, graphId: string | null, x: number, y: number, width: number, height: number) {
  return normalizeItem({ id, graphId, ref: {}, x, y, width, height })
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
