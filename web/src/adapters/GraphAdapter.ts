import type { ComfyAdapter } from "./BaseAdapter"
import {
  applyNodeTransform,
  byLocator,
  getActiveGraphContext,
  normalizeComfyNode,
  readTransformState,
  refreshGraph,
  selectedNodesFromCanvas,
  showToast,
  transformMatches
} from "./graph-utils"
import type { AlignItem, AlignTransform, GraphContext, OperationSnapshot } from "@/core/types"

export class GraphAdapter implements ComfyAdapter {
  readonly mode = "canvas" as const

  constructor(protected readonly app: any) {}

  isAvailable(): boolean {
    return Boolean(this.app?.canvas?.graph ?? this.app?.graph)
  }

  getActiveGraphContext(): GraphContext {
    return getActiveGraphContext(this.app)
  }

  getSelectedItems(context: GraphContext): AlignItem[] {
    return selectedNodesFromCanvas(this.app, context)
      .map((node) => normalizeComfyNode(node, context))
      .filter((item): item is AlignItem => Boolean(item))
      .filter((item) => !item.locked)
  }

  applyTransforms(context: GraphContext, transforms: AlignTransform[]): void {
    this.applyTransformsToItems(context, this.getSelectedItems(context), transforms)
  }

  applyTransformsToItems(context: GraphContext, items: AlignItem[], transforms: AlignTransform[]): number {
    let applied = 0
    const debugRows: any[] = []
    const groupedChildLocatorIds = this.selectedGroupChildLocatorIds(context, items)

    for (const transform of transforms) {
      const item = byLocator(items, transform.locatorId)
      if (!item) {
        debugRows.push({ locatorId: transform.locatorId, reason: "item-not-found", transform })
        continue
      }

      if (item.type !== "group" && groupedChildLocatorIds.has(item.locatorId)) {
        applied += 1
        continue
      }

      const before = readTransformState(item.ref)
      applyNodeTransform(item.ref, transform)
      this.applyVueFlowTransform(item, transform)
      const movedGroupChildren = item.type === "group" ? this.moveGroupChildren(context, item, transform) : 0
      const after = readTransformState(item.ref)
      const matched = transformMatches(item.ref, transform) || this.vueFlowStateMatches(item, transform)

      if (matched) {
        applied += 1
      }

      debugRows.push({
        locatorId: item.locatorId,
        id: item.id,
        before,
        transform,
        after,
        matched,
        movedGroupChildren
      })
    }

    if (applied < transforms.length) {
      console.warn("[SmartAlign] Some transforms did not verify after write", debugRows)
    }

    this.refresh(context)
    return applied
  }

  createSnapshot(context: GraphContext, items: AlignItem[]): OperationSnapshot {
    return {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      graphId: context.graphId,
      isRoot: context.isRoot,
      createdAt: Date.now(),
      items: items.map((item) => ({
        locatorId: item.locatorId,
        id: item.id,
        x: item.x,
        y: item.y,
        width: item.width,
        height: item.height
      }))
    }
  }

  restoreSnapshot(snapshot: OperationSnapshot): void {
    const context = this.getActiveGraphContext()
    if (context.graphId !== snapshot.graphId || context.isRoot !== snapshot.isRoot) {
      this.showToast("Please return to the graph where the operation was made before undoing.", "warning")
      return
    }

    // 撤销时扫描整个工作流，不能要求用户保持原来的选择状态。
    const graph = context.graph as any
    // 合并工作流中的普通节点和组框。
    const graphItems = [
      ...(Array.isArray(graph?._nodes ?? graph?.nodes) ? (graph?._nodes ?? graph?.nodes) : []),
      ...(Array.isArray(graph?._groups ?? graph?.groups) ? (graph?._groups ?? graph?.groups) : [])
    ]
    // 转换为插件通用对象，供撤销记录按唯一编号查找。
    const items = graphItems
      .map((node) => normalizeComfyNode(node, context))
      .filter((item): item is AlignItem => Boolean(item))
    for (const snapshotItem of snapshot.items) {
      const item = byLocator(items, snapshotItem.locatorId)
      if (!item) {
        continue
      }
      applyNodeTransform(item.ref, snapshotItem)
      this.applyVueFlowTransform(item, snapshotItem)
    }
    this.refresh(context)
  }

  refresh(context: GraphContext): void {
    refreshGraph(this.app, context)
  }

  showToast(message: string, type: "info" | "success" | "warning" | "error" = "info"): void {
    showToast(this.app, message, type)
  }

  getGroupChildren(context: GraphContext, groups: AlignItem[]): AlignItem[] {
    const result: AlignItem[] = []
    const seen = new Set<string>()
    for (const group of groups) {
      if (group.type !== "group") continue
      for (const child of this.groupChildItems(context, group)) {
        if (!seen.has(child.locatorId)) {
          seen.add(child.locatorId)
          result.push(child)
        }
      }
    }
    return result
  }

  private selectedGroupChildLocatorIds(context: GraphContext, items: AlignItem[]): Set<string> {
    const locatorIds = new Set<string>()
    for (const group of items.filter((item) => item.type === "group")) {
      for (const child of this.groupChildItems(context, group)) {
        locatorIds.add(child.locatorId)
      }
    }
    return locatorIds
  }

  private moveGroupChildren(context: GraphContext, group: AlignItem, transform: AlignTransform): number {
    const dx = transform.x - group.x
    const dy = transform.y - group.y
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
      return 0
    }

    let moved = 0
    for (const child of this.groupChildItems(context, group)) {
      const childTransform = {
        locatorId: child.locatorId,
        x: child.x + dx,
        y: child.y + dy,
        width: child.width,
        height: child.height
      }
      applyNodeTransform(child.ref, childTransform)
      this.applyVueFlowTransform(child, childTransform)
      moved += 1
    }

    return moved
  }

  private groupChildItems(context: GraphContext, group: AlignItem): AlignItem[] {
    const graph = context.graph as any
    const nodes = graph?._nodes ?? graph?.nodes ?? []
    if (!Array.isArray(nodes)) {
      return []
    }

    const nativeChildren = this.nativeGroupChildren(group.ref, nodes)
    const candidates = nativeChildren.length > 0 ? nativeChildren : nodes

    return candidates
      .map((node) => normalizeComfyNode(node, context))
      .filter((item): item is AlignItem => Boolean(item))
      // 组整体移动时，锁定节点也必须跟随，才能保持内部布局。
      .filter((item) => item.type !== "group")
      .filter((item) => nativeChildren.length > 0 || itemInsideGroup(item, group))
  }

  private nativeGroupChildren(groupRef: unknown, nodes: any[]): any[] {
    const group = groupRef as any
    if (!group || typeof group !== "object") {
      return []
    }

    if (Array.isArray(group._nodes) && group._nodes.length > 0) {
      return group._nodes
    }

    for (const method of ["computeInsideNodes", "recomputeInsideNodes"]) {
      const fn = group[method]
      if (typeof fn !== "function") {
        continue
      }
      try {
        const result = fn.call(group, nodes)
        if (Array.isArray(result)) {
          return result
        }
        if (Array.isArray(group._nodes)) {
          return group._nodes
        }
      } catch (error) {
        console.warn(`[SmartAlign] ${method} failed`, error)
      }
    }

    return []
  }

  private applyVueFlowTransform(item: AlignItem, transform: AlignTransform): void {
    const payload = {
      position: { x: transform.x, y: transform.y },
      dimensions: { width: transform.width, height: transform.height },
      style: {
        width: transform.width,
        height: transform.height
      }
    }
    const id = String(item.id)
    const candidates = [
      this.app?.vueFlow,
      this.app?.canvas?.vueFlow,
      this.app?.extensionManager?.vueFlow,
      this.app?.extensionManager?.workspace?.vueFlow,
      this.app?.workflowStore?.vueFlow,
      this.app?.nodeStore,
      this.app?.canvas?.nodeStore,
      ...this.discoverNodeUpdateTargets()
    ]

    for (const candidate of candidates) {
      this.safeApplyVueFlowUpdate(candidate, id, payload)
    }

    this.forceRenderedNodePosition(id, transform)
  }

  private forceRenderedNodePosition(id: string, transform: AlignTransform): void {
    if (typeof document === "undefined") {
      return
    }

    const escapedId = cssEscape(id)
    const selectors = [
      `.vue-flow__node[data-id="${escapedId}"]`,
      `.vue-flow__node[id="${escapedId}"]`,
      `[data-node-id="${escapedId}"]`,
      `[data-id="${escapedId}"]`
    ]

    for (const element of Array.from(document.querySelectorAll<HTMLElement>(selectors.join(",")))) {
      element.style.transform = `translate(${transform.x}px, ${transform.y}px)`
    }
  }

  private vueFlowStateMatches(item: AlignItem, transform: AlignTransform): boolean {
    const id = String(item.id)
    return this.discoverNodeUpdateTargets().some((target) => {
      const node = this.findNodeInUpdateTarget(target, id)
      return node ? this.nodePayloadMatches(node, transform) : false
    })
  }

  private safeApplyVueFlowUpdate(target: any, id: string, payload: any): void {
    if (!target || typeof target !== "object") {
      return
    }

    for (const method of ["updateNode", "updateNodeData", "setNode", "patchNode"]) {
      const fn = target?.[method]
      if (typeof fn !== "function") {
        continue
      }
      try {
        fn.call(target, id, method === "updateNodeData" ? payload.data ?? payload : payload)
      } catch (error) {
        console.warn(`[SmartAlign] ${method} failed`, error)
      }
    }

    if (typeof target.$patch === "function") {
      try {
        target.$patch((state: any) => {
          this.patchNodeCollections(state, id, payload)
        })
      } catch (error) {
        console.warn("[SmartAlign] $patch failed", error)
      }
    }

    this.patchNodeCollections(target, id, payload)
  }

  private patchNodeCollections(target: any, id: string, payload: any): void {
    const nodes = target?.nodes?.value ?? target?.nodes
    if (Array.isArray(nodes)) {
      const index = nodes.findIndex((entry) => String(entry?.id) === id)
      const node = index >= 0 ? nodes[index] : null
      if (node) {
        nodes.splice(index, 1, this.patchedVueFlowNode(node, payload))
      }
    }

    for (const map of [
      target?.nodeLookup?.value ?? target?.nodeLookup,
      target?.nodeInternals?.value ?? target?.nodeInternals,
      target?.nodeMap?.value ?? target?.nodeMap,
      target?.nodesById?.value ?? target?.nodesById
    ]) {
      this.patchNodeMap(map, id, payload)
    }
  }

  private findNodeInUpdateTarget(target: any, id: string): any | null {
    const nodes = target?.nodes?.value ?? target?.nodes
    if (Array.isArray(nodes)) {
      const node = nodes.find((entry) => String(entry?.id) === id)
      if (node) {
        return node
      }
    }

    for (const map of [
      target?.nodeLookup?.value ?? target?.nodeLookup,
      target?.nodeInternals?.value ?? target?.nodeInternals,
      target?.nodeMap?.value ?? target?.nodeMap,
      target?.nodesById?.value ?? target?.nodesById
    ]) {
      const node = this.findNodeInMap(map, id)
      if (node) {
        return node
      }
    }

    return null
  }

  private findNodeInMap(map: any, id: string): any | null {
    if (!map) {
      return null
    }
    if (map instanceof Map) {
      return map.get(id) ?? null
    }
    if (typeof map === "object") {
      return map[id] ?? null
    }
    return null
  }

  private nodePayloadMatches(node: any, transform: AlignTransform): boolean {
    const userNode = node?.internals?.userNode
    const candidates = [node, userNode].filter(Boolean)
    return candidates.some((candidate) => {
      const position = candidate.position ?? candidate.positionAbsolute ?? candidate.computedPosition
      const dimensions = candidate.dimensions ?? candidate.measured
      return (
        Math.abs(Number(position?.x) - transform.x) < 0.5 &&
        Math.abs(Number(position?.y) - transform.y) < 0.5 &&
        (dimensions === undefined ||
          (Math.abs(Number(dimensions?.width) - transform.width) < 0.5 &&
            Math.abs(Number(dimensions?.height) - transform.height) < 0.5))
      )
    })
  }

  private patchNodeMap(map: any, id: string, payload: any): void {
    if (!map) {
      return
    }

    if (map instanceof Map) {
      const entry = map.get(id)
      if (entry) {
        map.set(id, this.patchedVueFlowNode(entry, payload))
      }
      return
    }

    if (typeof map === "object" && map[id]) {
      map[id] = this.patchedVueFlowNode(map[id], payload)
    }
  }

  private patchedVueFlowNode(node: any, payload: any): any {
    const userNode = node?.internals?.userNode
    const next = {
      ...node,
      position: { ...(node?.position ?? {}), ...payload.position },
      positionAbsolute: { ...(node?.positionAbsolute ?? {}), ...payload.position },
      computedPosition: { ...(node?.computedPosition ?? {}), ...payload.position },
      dimensions: { ...(node?.dimensions ?? {}), ...payload.dimensions },
      measured: { ...(node?.measured ?? {}), ...payload.dimensions },
      style: { ...(node?.style ?? {}), ...payload.style }
    }

    if (userNode && typeof userNode === "object") {
      next.internals = { ...(node.internals ?? {}), userNode: this.patchedVueFlowNode(userNode, payload) }
    }

    return next
  }

  private discoverNodeUpdateTargets(): any[] {
    const roots = [
      this.app,
      this.app?.canvas,
      this.app?.extensionManager,
      this.app?.extensionManager?.workspace,
      ...this.vueRuntimeRoots()
    ]
    const found: any[] = []
    const seen = new Set<any>()

    const visit = (value: any, depth: number) => {
      if (!value || typeof value !== "object" || seen.has(value) || depth > 2) {
        return
      }
      seen.add(value)
      if (this.looksLikeNodeUpdateTarget(value)) {
        found.push(value)
      }
      for (const key of Object.keys(value).slice(0, 80)) {
        try {
          visit(value[key], depth + 1)
        } catch {
          // Ignore browser and framework accessors that throw.
        }
      }
    }

    for (const root of roots) {
      visit(root, 0)
    }

    return found
  }

  private vueRuntimeRoots(): any[] {
    if (typeof document === "undefined") {
      return []
    }

    const roots: any[] = []
    const elements = [
      document.querySelector("#app"),
      document.querySelector(".vue-flow"),
      ...Array.from(document.querySelectorAll(".vue-flow__node")).slice(0, 20)
    ].filter(Boolean) as any[]

    for (const element of elements) {
      const app = element.__vue_app__
      if (app) {
        roots.push(app, app._context, app.config?.globalProperties)
        const piniaStores = app.config?.globalProperties?.$pinia?._s
        if (piniaStores instanceof Map) {
          roots.push(...Array.from(piniaStores.values()))
        }
      }

      let component = element.__vueParentComponent
      for (let depth = 0; component && depth < 5; depth += 1) {
        roots.push(component, component.proxy, component.exposed, component.setupState, component.props, component.appContext)
        const piniaStores = component.appContext?.config?.globalProperties?.$pinia?._s
        if (piniaStores instanceof Map) {
          roots.push(...Array.from(piniaStores.values()))
        }
        component = component.parent
      }
    }

    return roots
  }

  private looksLikeNodeUpdateTarget(value: any): boolean {
    if (!value || typeof value !== "object") {
      return false
    }
    if (
      typeof value.updateNode === "function" ||
      typeof value.setNode === "function" ||
      typeof value.patchNode === "function"
    ) {
      return true
    }
    const nodes = value.nodes?.value ?? value.nodes
    if (Array.isArray(nodes) && nodes.some((node) => node?.id !== undefined && node?.position)) {
      return true
    }

    const maps = [value.nodeLookup?.value ?? value.nodeLookup, value.nodeInternals?.value ?? value.nodeInternals]
    return maps.some((map) => {
      if (map instanceof Map) {
        return Array.from(map.values()).some((node) => node?.id !== undefined || node?.internals?.userNode?.id !== undefined)
      }
      return false
    })
  }
}

function cssEscape(value: string): string {
  return typeof CSS !== "undefined" && typeof CSS.escape === "function"
    ? CSS.escape(value)
    : value.replace(/["\\]/g, "\\$&")
}

function itemInsideGroup(item: AlignItem, group: AlignItem): boolean {
  const tolerance = 2
  return (
    item.left >= group.left - tolerance &&
    item.right <= group.right + tolerance &&
    item.top >= group.top - tolerance &&
    item.bottom <= group.bottom + tolerance
  )
}
