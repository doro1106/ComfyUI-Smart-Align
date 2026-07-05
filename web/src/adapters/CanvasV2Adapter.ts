import type { ComfyAdapter } from "./BaseAdapter"
import type { AlignItem, AlignTransform, GraphContext, OperationSnapshot } from "@/core/types"
import { normalizeItem } from "@/core/geometry"

type AnyObj = Record<string, any>

export class CanvasV2Adapter implements ComfyAdapter {
  readonly mode = "vue" as const

  constructor(protected readonly app: any) {}

  isAvailable(): boolean {
    if (this.app?.canvas?.vueFlow) return true
    if (this.app?.vueFlow) return true
    if (this.app?.nodeStore) return true
    if (this.app?.canvas?.nodeStore) return true
    if ((window as any).__comfy__) return true
    return false
  }

  getActiveGraphContext(): GraphContext {
    return {
      graph: this.app?.canvas?.graph ?? this.app?.graph ?? null,
      graphId: null,
      isRoot: true,
      depth: 0
    }
  }

  getSelectedItems(context: GraphContext): AlignItem[] {
    const nodes = this.getSelectedV2Nodes()
    if (nodes.length === 0) return []

    return nodes
      .map((node: any) => this.normalizeVueFlowNode(node, context))
      .filter((item: AlignItem | null): item is AlignItem => item !== null)
      .filter((item: AlignItem) => !item.locked)
  }

  applyTransforms(context: GraphContext, transforms: AlignTransform[]): void {
    this.applyTransformsToItems(context, this.getSelectedItems(context), transforms)
  }

  applyTransformsToItems(context: GraphContext, items: AlignItem[], transforms: AlignTransform[]): number {
    let applied = 0

    for (const transform of transforms) {
      const item = items.find(i => i.locatorId === transform.locatorId)
      if (!item) continue

      // 在移动组框前读取子节点，避免组框坐标变化影响范围判断。
      const groupChildren = item.type === "group" ? this.groupChildEntries(context, item) : []
      // 计算组框本次横向移动距离。
      const dx = transform.x - item.x
      // 计算组框本次纵向移动距离。
      const dy = transform.y - item.y
      const node = item.ref as AnyObj
      let ok = false

      if (this.updateVueFlowNode(node, transform)) ok = true
      if (this.setNodeProps(node, transform)) ok = true

      if (node.data?.node && typeof node.data.node === "object") {
        this.applyToLiteNode(node.data.node, transform)
        ok = true
      }

      if (node.internals?.userNode && typeof node.internals.userNode === "object") {
        this.setNodeProps(node.internals.userNode, transform)
        ok = true
      }

      this.forceDomPosition(String(node.id), transform)

      // 非父子绑定节点不会自动跟随组框，需要手动增加相同位移。
      for (const childEntry of groupChildren.filter((entry) => !entry.parentLinked)) {
        // 保持子节点大小不变，只增加组框的移动距离。
        const childTransform: AlignTransform = {
          locatorId: childEntry.item.locatorId,
          x: childEntry.item.x + dx,
          y: childEntry.item.y + dy,
          width: childEntry.item.width,
          height: childEntry.item.height
        }
        // 同步更新 VueFlow 包装节点。
        this.updateVueFlowNode(childEntry.item.ref as AnyObj, childTransform)
        // 同步更新包装节点直接保存的位置。
        this.setNodeProps(childEntry.item.ref as AnyObj, childTransform)
        // 取得 ComfyUI 内部的真实节点。
        const childRef = childEntry.item.ref as AnyObj
        // 同步更新 ComfyUI 内部真实节点的位置。
        if (childRef.data?.node) this.applyToLiteNode(childRef.data.node, childTransform)
        // 立即刷新当前显示位置。
        this.forceDomPosition(String(childRef.id), childTransform)
      }

      if (ok) applied++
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
      items: items.map(item => ({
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
    // 撤销时扫描工作流全部节点，不能依赖用户仍然保持原来的选择。
    const items = this.getAllV2Nodes()
      // 把 VueFlow 包装节点转换成插件通用格式。
      .map((node) => this.normalizeVueFlowNode(node, context))
      // 去掉无法识别的数据。
      .filter((item): item is AlignItem => item !== null)

    for (const si of snapshot.items) {
      const item = items.find(i => i.locatorId === si.locatorId)
      if (!item) continue

      const node = item.ref as AnyObj
      this.updateVueFlowNode(node, si)
      this.setNodeProps(node, si)
      this.forceDomPosition(String(node.id), si)

      if (node.data?.node) {
        this.applyToLiteNode(node.data.node, si)
      }
    }
    this.refresh(context)
  }

  refresh(_context?: GraphContext): void {
    this.safeCall(this.app?.canvas?.graph, "setDirtyCanvas", true, true)
    this.safeCall(this.app?.canvas, "setDirty", true, true)
    this.safeCall(this.app?.canvas, "setDirtyCanvas", true, true)
    this.safeCall(this.app?.canvas, "draw", true, true)
    this.safeCall(this.app?.graph, "setDirtyCanvas", true, true)

    this.triggerVueFlowRender()
  }

  showToast(message: string, type: "info" | "success" | "warning" | "error" = "info"): void {
    const api = this.app?.extensionManager?.toast ?? this.app?.ui?.toast
    if (api?.add) {
      api.add({ severity: type, summary: "Smart Align", detail: message, life: 2500 })
      return
    }
    const level = type === "error" ? "error" : type === "warning" ? "warn" : "log"
    console[level](`[SmartAlign] ${message}`)
  }

  getGroupChildren(context: GraphContext, groups: AlignItem[]): AlignItem[] {
    // 保存所有组框找到的内部节点。
    const result: AlignItem[] = []
    // 避免嵌套数据源导致同一节点重复出现。
    const seen = new Set<string>()
    // 逐个处理已选组框。
    for (const group of groups) {
      // 普通节点不需要查询内部节点。
      if (group.type !== "group") continue
      // 使用父子关系、内部列表和范围判断查找组内节点。
      for (const entry of this.groupChildEntries(context, group)) {
        // 读取已经标准化的节点对象。
        const item = entry.item
        // 第一次遇到当前节点时才加入结果。
        if (!seen.has(item.locatorId)) {
          seen.add(item.locatorId)
          result.push(item)
        }
      }
    }
    return result
  }

  // 返回组内节点，并记录节点是否由 VueFlow 父子关系自动带动。
  private groupChildEntries(
    context: GraphContext,
    group: AlignItem
  ): Array<{ item: AlignItem; parentLinked: boolean }> {
    // 收集当前 VueFlow 中的全部节点包装对象。
    const allNodes = this.getAllV2Nodes()
    // 没有节点时直接返回空结果。
    if (allNodes.length === 0) return []
    // 读取当前组框编号。
    const groupId = String(group.id)
    // 保存最终找到的子节点。
    const result: Array<{ item: AlignItem; parentLinked: boolean }> = []
    // 避免一个节点被多种识别方式重复加入。
    const seen = new Set<string>()
    // 统一加入子节点并保留父子绑定信息。
    const append = (node: AnyObj, parentLinked: boolean) => {
      // 把 VueFlow 节点转换成插件通用格式。
      const item = this.normalizeVueFlowNode(node, context)
      // 组框本身和重复节点不能作为内部普通节点加入。
      if (!item || item.type === "group" || seen.has(item.locatorId)) return
      // 记录当前节点已经加入。
      seen.add(item.locatorId)
      // 锁定节点也必须保留，确保组内布局不会散开。
      result.push({ item, parentLinked })
    }

    // 优先使用 VueFlow 明确的父子关系。
    for (const node of allNodes) {
      // 兼容不同版本使用的父节点字段名。
      const parentId = String(node.parentId ?? node.parentNode ?? node.parent_node ?? "")
      // 父节点编号一致时，节点会由 VueFlow 自动跟随组框。
      if (parentId === groupId) append(node, true)
    }

    // 取得组框内部保存的 LiteGraph 组对象。
    const groupRef = group.ref as AnyObj
    // 优先使用包装对象内部的真实组对象。
    const nativeGroup = groupRef?.data?.node ?? groupRef?.internals?.userNode?.data?.node ?? groupRef
    // 取得全部真实节点，供 ComfyUI 的组计算方法使用。
    const nativeNodes = allNodes.map((node) => node?.data?.node ?? node?.internals?.userNode ?? node)
    // 读取组对象直接保存的内部节点列表。
    let nativeChildren = Array.isArray(nativeGroup?._nodes) ? nativeGroup._nodes : []
    // 没有直接列表时，调用 ComfyUI 提供的组内节点计算方法。
    if (nativeChildren.length === 0) {
      for (const method of ["computeInsideNodes", "recomputeInsideNodes"]) {
        // 读取当前计算方法。
        const fn = nativeGroup?.[method]
        // 当前版本没有这个方法时继续检查下一个。
        if (typeof fn !== "function") continue
        try {
          // 调用 ComfyUI 原生方法计算内部节点。
          const calculated = fn.call(nativeGroup, nativeNodes)
          // 方法可能直接返回数组，也可能写入组对象的 _nodes。
          nativeChildren = Array.isArray(calculated)
            ? calculated
            : Array.isArray(nativeGroup?._nodes)
              ? nativeGroup._nodes
              : []
        } catch (error) {
          // 输出诊断信息，但不影响后面的范围兜底判断。
          console.warn(`[SmartAlign] ${method} failed`, error)
        }
        // 已经找到内部节点后停止继续调用其他方法。
        if (nativeChildren.length > 0) break
      }
    }

    // 把真实内部节点映射回 VueFlow 包装节点。
    for (const nativeChild of nativeChildren) {
      // 读取真实节点编号。
      const childId = String(nativeChild?.id ?? nativeChild?.graph_node_id ?? "")
      // 通过对象引用或编号找到对应包装节点。
      const wrapper = allNodes.find((node) => {
        return (
          node === nativeChild ||
          node?.data?.node === nativeChild ||
          node?.internals?.userNode === nativeChild ||
          (childId !== "" && this.v2NodeMatchesId(node, childId))
        )
      })
      // 找到包装节点后按普通非父子节点加入。
      if (wrapper) append(wrapper, false)
    }

    // 原生关系缺失时，使用绝对坐标判断完全位于组框内的节点。
    if (result.length === 0) {
      // 读取组框四条边的位置。
      const groupBounds = this.absoluteBounds(groupRef, group)
      // 检查全部普通节点是否完全位于组框范围内。
      for (const node of allNodes) {
        // 跳过组框自己。
        if (String(this.v2NodeId(node) ?? "") === groupId) continue
        // 转换节点数据，供范围判断使用。
        const item = this.normalizeVueFlowNode(node, context)
        // 其他组框不能作为当前组的内部普通节点。
        if (!item || item.type === "group") continue
        // 使用绝对坐标读取节点范围。
        const bounds = this.absoluteBounds(node, item)
        // 完全位于组框内时加入结果。
        if (this.boundsInside(bounds, groupBounds)) append(node, false)
      }
    }

    // 返回组框的全部内部节点。
    return result
  }

  // 读取节点在整个画布上的绝对范围。
  private absoluteBounds(node: AnyObj, fallback: AlignItem) {
    // 父子节点优先使用 VueFlow 提供的绝对坐标。
    const position =
      this.readPositionObject(node?.positionAbsolute) ??
      this.readPositionObject(node?.internals?.positionAbsolute) ??
      this.readPositionObject(node?.computedPosition) ??
      { x: fallback.x, y: fallback.y }
    // 返回范围判断需要的四条边。
    return {
      left: position.x,
      top: position.y,
      right: position.x + fallback.width,
      bottom: position.y + fallback.height
    }
  }

  // 判断一个节点是否完整位于组框范围内。
  private boundsInside(
    child: { left: number; top: number; right: number; bottom: number },
    group: { left: number; top: number; right: number; bottom: number }
  ): boolean {
    // 允许两像素误差，避免小数坐标造成误判。
    const tolerance = 2
    // 四条边都在组框内才算真正属于这个组。
    return (
      child.left >= group.left - tolerance &&
      child.right <= group.right + tolerance &&
      child.top >= group.top - tolerance &&
      child.bottom <= group.bottom + tolerance
    )
  }

  private getAllV2Nodes(): any[] {
    const roots = this.v2SelectionRoots()
    const all: any[] = []
    const seen = new Set<any>()
    for (const root of roots) {
      const collections = [
        root?.nodes,
        root?.nodeLookup,
        root?.nodeInternals,
        root?.nodeMap,
        root?.nodesById
      ]
      for (const col of collections) {
        for (const node of this.nodesFromCollection(col)) {
          if (!seen.has(node)) {
            seen.add(node)
            all.push(node)
          }
        }
      }
    }
    return all
  }

  private getSelectedV2Nodes(): any[] {
    const roots = this.v2SelectionRoots()
    const selected: any[] = []

    for (const root of roots) {
      selected.push(...this.resolveSelectionCollection(root?.selected_nodes, roots))
      selected.push(...this.resolveSelectionCollection(root?.selectedNodes, roots))
      selected.push(...this.resolveSelectionCollection(root?.selectedItems, roots))
      selected.push(...this.resolveSelectionCollection(root?.selection?.nodes, roots))
      selected.push(...this.resolveSelectionCollection(root?.selection?.items, roots))
      selected.push(...this.resolveSelectionCollection(root?.selection?.selectedNodes, roots))
      selected.push(...this.resolveSelectionCollection(root?.selection?.selectedItems, roots))
    }

    const explicit = this.uniqueV2Nodes(selected, roots)
    if (explicit.length > 0) return explicit

    for (const root of roots) {
      selected.push(...this.selectedNodesFromCollections(root))
    }
    selected.push(...this.selectedNodesFromDom(roots))

    return this.uniqueV2Nodes(selected, roots)
  }

  private v2SelectionRoots(): any[] {
    const roots = [
      this.app?.canvas?.vueFlow,
      this.app?.vueFlow,
      this.app?.canvas?.nodeStore,
      this.app?.nodeStore,
      this.app?.canvas,
      this.app,
      this.app?.extensionManager,
      this.app?.extensionManager?.workspace,
      ...this.vueRuntimeRoots()
    ]
    const seen = new Set<any>()
    return roots.filter((root) => {
      if (!root || typeof root !== "object" || seen.has(root)) return false
      seen.add(root)
      return true
    })
  }

  private resolveSelectionCollection(source: any, roots: any[]): any[] {
    const value = this.unwrapRef(source)
    if (!value) return []

    if (Array.isArray(value)) {
      return value.map((item) => this.resolveSelectedNode(item, roots)).filter(Boolean)
    }

    if (value instanceof Map) {
      return Array.from(value.entries())
        .map(([key, item]) => this.resolveSelectedEntry(key, item, roots))
        .filter(Boolean)
    }

    if (value instanceof Set) {
      return Array.from(value.values()).map((item) => this.resolveSelectedNode(item, roots)).filter(Boolean)
    }

    if (typeof value === "object") {
      if (this.looksLikeV2Node(value)) {
        const node = this.resolveSelectedNode(value, roots)
        return node ? [node] : []
      }

      return Object.entries(value)
        .map(([key, item]) => this.resolveSelectedEntry(key, item, roots))
        .filter(Boolean)
    }

    const node = this.resolveSelectedNode(value, roots)
    return node ? [node] : []
  }

  private resolveSelectedEntry(key: unknown, value: unknown, roots: any[]): any | null {
    if (value === false || value === null || value === undefined) {
      return null
    }

    if (value === true || value === 1 || value === "true") {
      return this.findV2NodeById(key, roots)
    }

    return this.resolveSelectedNode(value, roots) ?? this.findV2NodeById(key, roots)
  }

  private resolveSelectedNode(value: unknown, roots: any[]): any | null {
    if (value === null || value === undefined) return null

    if (typeof value !== "object") {
      return this.findV2NodeById(value, roots)
    }

    const record = value as AnyObj
    const candidates = [
      record.node,
      record.group,
      record.item,
      record.value,
      record.ref,
      record.data?.node,
      record.internals?.userNode,
      record
    ]

    for (const candidate of candidates) {
      if (candidate === null || candidate === undefined) continue

      if (typeof candidate !== "object") {
        const node = this.findV2NodeById(candidate, roots)
        if (node) return node
        continue
      }

      const id = this.v2NodeId(candidate)
      if (id !== null) {
        return this.findV2NodeById(id, roots) ?? candidate
      }

      if (this.looksLikeV2Node(candidate)) {
        return candidate
      }
    }

    return null
  }

  private selectedNodesFromCollections(root: any): any[] {
    const selected: any[] = []
    const collections = [
      root?.nodes,
      root?.nodeLookup,
      root?.nodeInternals,
      root?.nodeMap,
      root?.nodesById
    ]

    for (const collection of collections) {
      for (const node of this.nodesFromCollection(collection)) {
        if (this.isSelectedV2Node(node)) selected.push(node)
      }
    }

    return selected
  }

  private nodesFromCollection(source: any): any[] {
    const value = this.unwrapRef(source)
    if (!value) return []

    if (Array.isArray(value)) return value.filter(Boolean)
    if (value instanceof Map) return Array.from(value.values()).filter(Boolean)
    if (value instanceof Set) return Array.from(value.values()).filter(Boolean)

    if (typeof value === "object") {
      if (this.looksLikeV2Node(value)) return [value]
      return Object.values(value).filter(Boolean)
    }

    return []
  }

  private selectedNodesFromDom(roots: any[]): any[] {
    if (typeof document === "undefined") return []

    const selectors = [
      ".vue-flow__node.selected",
      ".vue-flow__node.vue-flow__node-selected",
      '.vue-flow__node[aria-selected="true"]',
      '.vue-flow__node[data-selected="true"]'
    ]
    const nodes: any[] = []

    for (const el of Array.from(document.querySelectorAll<HTMLElement>(selectors.join(",")))) {
      const id = el.dataset?.id ?? el.dataset?.nodeId ?? el.getAttribute("data-id") ?? el.id
      const node = id ? this.findV2NodeById(id, roots) : null
      if (node) {
        nodes.push(node)
        continue
      }

      const component = (el as any).__vueParentComponent
      const componentNode =
        component?.exposed?.node ??
        component?.props?.node ??
        component?.setupState?.node ??
        component?.proxy?.node
      const resolved = this.resolveSelectedNode(componentNode, roots)
      if (resolved) nodes.push(resolved)
    }

    return nodes
  }

  private findV2NodeById(id: unknown, roots: any[]): any | null {
    if (id === null || id === undefined) return null
    const idText = String(id)

    for (const root of roots) {
      const collections = [
        root?.nodes,
        root?.nodeLookup,
        root?.nodeInternals,
        root?.nodeMap,
        root?.nodesById
      ]

      for (const collection of collections) {
        for (const node of this.nodesFromCollection(collection)) {
          if (this.v2NodeMatchesId(node, idText)) return node
        }
      }
    }

    return null
  }

  private uniqueV2Nodes(nodes: any[], roots: any[]): any[] {
    const selected: any[] = []
    const seenIds = new Set<string>()
    const seenRefs = new Set<any>()

    for (const entry of nodes) {
      const node = this.resolveSelectedNode(entry, roots) ?? entry
      if (!node || typeof node !== "object") continue

      const id = this.v2NodeId(node)
      if (id !== null) {
        if (seenIds.has(id)) continue
        seenIds.add(id)
      } else {
        if (seenRefs.has(node)) continue
        seenRefs.add(node)
      }

      selected.push(node)
    }

    return selected
  }

  private vueRuntimeRoots(): any[] {
    if (typeof document === "undefined") return []

    const roots: any[] = []
    const elements = [
      document.querySelector("#app"),
      document.querySelector(".vue-flow"),
      ...Array.from(document.querySelectorAll(".vue-flow__node")).slice(0, 20)
    ].filter(Boolean) as any[]

    for (const element of elements) {
      const vueApp = element.__vue_app__
      if (vueApp) {
        roots.push(vueApp, vueApp._context, vueApp.config?.globalProperties)
        const piniaStores = vueApp.config?.globalProperties?.$pinia?._s
        if (piniaStores instanceof Map) roots.push(...Array.from(piniaStores.values()))
      }

      let component = element.__vueParentComponent
      for (let depth = 0; component && depth < 5; depth += 1) {
        roots.push(component, component.proxy, component.exposed, component.setupState, component.props, component.appContext)
        const piniaStores = component.appContext?.config?.globalProperties?.$pinia?._s
        if (piniaStores instanceof Map) roots.push(...Array.from(piniaStores.values()))
        component = component.parent
      }
    }

    return roots
  }

  private isSelectedV2Node(node: AnyObj): boolean {
    return Boolean(
      node?.selected ||
        node?.isSelected ||
        node?._selected ||
        node?.data?.selected ||
        node?.internals?.selected ||
        node?.internals?.userNode?.selected
    )
  }

  private looksLikeV2Node(value: any): boolean {
    return Boolean(
      value &&
        typeof value === "object" &&
        (value.id !== undefined ||
          value.graph_node_id !== undefined ||
          value.position !== undefined ||
          value.positionAbsolute !== undefined ||
          value.computedPosition !== undefined ||
          value.data?.node !== undefined ||
          value.internals?.userNode !== undefined)
    )
  }

  private v2NodeMatchesId(node: any, id: string): boolean {
    return (
      this.v2NodeId(node) === id ||
      String(node?.data?.node?.id ?? "") === id ||
      String(node?.internals?.userNode?.id ?? "") === id
    )
  }

  private v2NodeId(node: any): string | null {
    const id = node?.id ?? node?.graph_node_id ?? node?.data?.id ?? node?.data?.node?.id ?? node?.internals?.userNode?.id
    return id === undefined || id === null || id === "" ? null : String(id)
  }

  private unwrapRef(value: any): any {
    return value?.value ?? value
  }

  private cssEscape(value: string): string {
    return typeof CSS !== "undefined" && typeof CSS.escape === "function"
      ? CSS.escape(value)
      : value.replace(/["\\]/g, "\\$&")
  }

  private normalizeVueFlowNode(node: any, context: GraphContext): AlignItem | null {
    if (!node) return null
    const id = String(node.id ?? node.graph_node_id ?? "")
    if (!id) return null

    const pos = this.readPosition(node)
    const size = this.readSize(node)

    return normalizeItem({
      id,
      graphId: context.graphId,
      type: this.isGroupLike(node) ? "group" : "node",
      ref: node,
      x: pos.x,
      y: pos.y,
      width: size.width,
      height: size.height,
      locked: Boolean(node.locked ?? node.data?.locked ?? node.data?.node?.locked ?? false),
      collapsed: Boolean(node.collapsed ?? node.data?.collapsed ?? false)
    })
  }

  private readPosition(node: AnyObj): { x: number; y: number } {
    const position =
      this.readPositionObject(node.position) ??
      this.readPositionObject(node.computedPosition) ??
      this.readPositionObject(node.positionAbsolute) ??
      this.readPositionObject(node.internals?.positionAbsolute) ??
      this.readPositionObject(node.data?.position) ??
      this.readPositionObject(node.data?.node?.pos) ??
      this.readPositionObject(node.data?.node?.position)

    if (position) {
      return position
    }

    return { x: Number(node.x ?? 0), y: Number(node.y ?? 0) }
  }

  private readSize(node: AnyObj): { width: number; height: number } {
    const size =
      this.readSizeObject(node.size) ??
      this.readSizeObject(node.dimensions) ??
      this.readSizeObject(node.measured) ??
      this.readSizeObject(node.computedSize) ??
      this.readSizeObject(node.internals?.dimensions) ??
      this.readSizeObject(node.data?.size) ??
      this.readSizeObject(node.data?.dimensions) ??
      this.readSizeObject(node.data?.node?.size) ??
      this.readSizeObject(node.data?.node?.dimensions) ??
      this.readDomSize(node)

    if (size) {
      return size
    }

    return { width: Number(node.width ?? node.w ?? 140), height: Number(node.height ?? node.h ?? 80) }
  }

  private readPositionObject(value: any): { x: number; y: number } | null {
    if (Array.isArray(value)) {
      return { x: Number(value[0] ?? 0), y: Number(value[1] ?? 0) }
    }
    if (!value || typeof value !== "object") {
      return null
    }
    if ("x" in value || "y" in value) {
      return { x: Number(value.x ?? 0), y: Number(value.y ?? 0) }
    }
    if ("left" in value || "top" in value) {
      return { x: Number(value.left ?? 0), y: Number(value.top ?? 0) }
    }
    return null
  }

  private readSizeObject(value: any): { width: number; height: number } | null {
    if (Array.isArray(value)) {
      return { width: Number(value[0] ?? 140), height: Number(value[1] ?? 80) }
    }
    if (!value || typeof value !== "object") {
      return null
    }
    if ("width" in value || "height" in value) {
      return { width: Number(value.width ?? 140), height: Number(value.height ?? 80) }
    }
    if ("w" in value || "h" in value) {
      return { width: Number(value.w ?? 140), height: Number(value.h ?? 80) }
    }
    return null
  }

  private readDomSize(node: AnyObj): { width: number; height: number } | null {
    if (typeof document === "undefined") return null
    const id = this.v2NodeId(node)
    if (!id) return null

    try {
      const escaped = this.cssEscape(id)
      const selectors = [
        `.vue-flow__node[data-id="${escaped}"]`,
        `[data-node-id="${escaped}"]`,
        `[data-id="${escaped}"]`
      ]

      for (const el of document.querySelectorAll<HTMLElement>(selectors.join(","))) {
        const rect = el.getBoundingClientRect()
        const width = el.offsetWidth || parseFloat(el.style.width) || rect.width
        const height = el.offsetHeight || parseFloat(el.style.height) || rect.height
        if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
          return { width, height }
        }
      }
    } catch (_) { /* ignore */ }

    return null
  }

  private isGroupLike(node: AnyObj): boolean {
    const t = (node.type ?? "").toLowerCase()
    if (t.includes("group") || t.includes("subgraph")) return true
    if (node.data?.node?.computeInsideNodes) return true
    return false
  }

  private updateVueFlowNode(node: AnyObj, transform: AlignTransform): boolean {
    const vueFlow = this.app?.canvas?.vueFlow ?? this.app?.vueFlow
    const nodeStore = this.app?.canvas?.nodeStore ?? this.app?.nodeStore
    const id = String(node.id)
    let ok = false

    const payload = {
      position: { x: transform.x, y: transform.y },
      dimensions: { width: transform.width, height: transform.height }
    }

    for (const target of [vueFlow, nodeStore].filter(Boolean)) {
      for (const method of ["updateNode", "setNode", "patchNode"]) {
        const fn = target[method]
        if (typeof fn === "function") {
          try {
            fn.call(target, id, method === "patchNode" ? { position: payload.position } : payload)
            ok = true
          } catch (_) { /* ignore */ }
        }
      }

      const nodes = this.unwrapArray(target.nodes)
      const idx = nodes.findIndex((n: any) => String(n.id) === id)
      if (idx >= 0) {
        try {
          nodes[idx] = { ...nodes[idx], ...payload }
          ok = true
        } catch (_) { /* ignore */ }
      }
    }

    try {
      const el = document.querySelector(`[data-id="${CSS.escape(id)}"]`)
      if (el) {
        const vnode = (el as any).__vueParentComponent
        if (vnode?.exposed?.node) {
          const n = vnode.exposed.node
          if (n.position) { n.position.x = transform.x; n.position.y = transform.y; ok = true }
        }
      }
    } catch (_) { /* ignore */ }

    return ok
  }

  private setNodeProps(node: AnyObj, transform: AlignTransform): boolean {
    if (!node || typeof node !== "object") return false
    let ok = false

    const posProps = ["position", "computedPosition", "positionAbsolute"]
    for (const key of posProps) {
      if (node[key] && typeof node[key] === "object" && !Array.isArray(node[key])) {
        node[key].x = transform.x
        node[key].y = transform.y
        ok = true
      }
    }

    if (node.dimensions && typeof node.dimensions === "object") {
      node.dimensions.width = transform.width
      node.dimensions.height = transform.height
      ok = true
    }
    if (node.measured && typeof node.measured === "object") {
      node.measured.width = transform.width
      node.measured.height = transform.height
    }

    return ok
  }

  private forceDomPosition(id: string, transform: AlignTransform): void {
    if (typeof document === "undefined" || typeof CSS === "undefined") return
    try {
      const escaped = CSS.escape(id)
      const selectors = [
        `.vue-flow__node[data-id="${escaped}"]`,
        `[data-node-id="${escaped}"]`
      ]
      for (const el of document.querySelectorAll<HTMLElement>(selectors.join(","))) {
        el.style.transform = `translate(${transform.x}px, ${transform.y}px)`
      }
    } catch (_) { /* ignore */ }
  }

  private applyToLiteNode(node: AnyObj, transform: AlignTransform): void {
    if (!node) return
    if (node.pos) {
      if (Array.isArray(node.pos)) { node.pos[0] = transform.x; node.pos[1] = transform.y }
      else { node.pos.x = transform.x; node.pos.y = transform.y }
    }
    if (node.size) {
      if (Array.isArray(node.size)) { node.size[0] = transform.width; node.size[1] = transform.height }
      else { node.size.width = transform.width; node.size.height = transform.height }
    }
    node.x = transform.x; node.y = transform.y
    node.width = transform.width; node.height = transform.height
  }

  private triggerVueFlowRender(): void {
    const vueFlow = this.app?.canvas?.vueFlow ?? this.app?.vueFlow
    if (!vueFlow) return

    if (typeof vueFlow.emit === "function") {
      try { vueFlow.emit("viewport-changed", {}) } catch (_) { /* ignore */ }
    }

    try {
      const nodes = vueFlow.nodes?.value ?? vueFlow.nodes
      if (Array.isArray(nodes)) {
        const copy = [...nodes]
        if (Array.isArray(vueFlow.nodes?.value)) {
          vueFlow.nodes.value = copy
        } else {
          vueFlow.nodes = copy
        }
      }
    } catch (_) { /* ignore */ }
  }

  private unwrapArray(val: any): any[] {
    if (!val) return []
    const arr = val.value ?? val
    return Array.isArray(arr) ? arr : []
  }

  private safeCall(obj: any, method: string, ...args: any[]): void {
    if (!obj || typeof obj[method] !== "function") return
    try { obj[method](...args) } catch (_) { /* ignore */ }
  }
}
