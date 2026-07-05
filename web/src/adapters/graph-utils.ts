import { normalizeItem } from "@/core/geometry"
import type { AlignItem, AlignTransform, GraphContext } from "@/core/types"

type AnyRecord = Record<string, any>

export function getGraphId(graph: any, isRoot: boolean): string | null {
  if (!graph || isRoot) {
    return null
  }
  return String(graph.id ?? graph.uuid ?? graph._uuid ?? graph._id ?? graph.graph_id ?? "subgraph")
}

export function getActiveGraphContext(app: any): GraphContext {
  const graph = app?.canvas?.graph ?? app?.graph ?? null
  const isRoot = graph === app?.graph || !app?.graph
  return {
    graph,
    graphId: getGraphId(graph, isRoot),
    isRoot,
    depth: inferDepth(graph),
    parentSubgraphNode: graph?._subgraph_node ?? graph?.subgraphNode ?? undefined
  }
}

export function inferDepth(graph: any): number {
  let depth = 0
  let cursor = graph
  while (cursor?._parent_graph || cursor?.parentGraph) {
    depth += 1
    cursor = cursor._parent_graph ?? cursor.parentGraph
  }
  return depth
}

export function selectedNodesFromCanvas(app: any, context: GraphContext): any[] {
  const canvas = app?.canvas
  const graph = context.graph as AnyRecord | null
  const nodes = graphNodes(graph)
  const groups = graphGroups(graph)
  const selectedGroups = selectedGroupsFromCanvas(canvas, groups)
  const selectedSources = [
    canvas?.selected_nodes,
    canvas?.selectedNodes,
    canvas?.selectedItems,
    canvas?.selection?.nodes,
    canvas?.selection?.items,
    canvas?.selection?.selectedNodes,
    canvas?.selection?.selectedItems,
    app?.selection?.nodes,
    app?.selection?.items,
    app?.extensionManager?.selection?.nodes,
    app?.extensionManager?.selection?.items
  ]

  for (const selected of selectedSources) {
    const resolved = resolveSelectedCollection(selected, nodes, groups, selectedGroups)
    if (resolved.length > 0) {
      return resolved
    }
  }

  return uniqueItems([
    ...nodes.filter((node) => Boolean(node?.selected || node?.is_selected || node?._selected)),
    ...selectedGroups
  ])
}

function resolveSelectedCollection(selected: unknown, nodes: any[], groups: any[], selectedGroups: any[]): any[] {
  if (Array.isArray(selected)) {
    return uniqueItems([...selected.map((item) => resolveSelectedNode(item, nodes, groups)), ...selectedGroups])
  }

  if (selected instanceof Map) {
    return uniqueItems([
      ...Array.from(selected.entries()).map(([key, value]) => resolveSelectedEntry(key, value, nodes, groups)),
      ...selectedGroups
    ])
  }

  if (selected instanceof Set) {
    return uniqueItems([
      ...Array.from(selected.values()).map((item) => resolveSelectedNode(item, nodes, groups)),
      ...selectedGroups
    ])
  }

  if (selected && typeof selected === "object") {
    return uniqueItems([
      ...Object.entries(selected).map(([key, value]) => resolveSelectedEntry(key, value, nodes, groups)),
      ...selectedGroups
    ])
  }

  return []
}

function graphNodes(graph: AnyRecord | null): any[] {
  const nodes = graph?._nodes ?? graph?.nodes ?? []
  return Array.isArray(nodes) ? nodes.filter(Boolean) : []
}

function graphGroups(graph: AnyRecord | null): any[] {
  const groups = graph?._groups ?? graph?.groups ?? []
  return Array.isArray(groups) ? groups.filter(Boolean) : []
}

/**
 * 修复：选中两个组框后对齐无效的问题
 *
 * 原代码的问题：
 * - canvas.selected_group（单数）在 ComfyUI 中可能是一个单独的组对象
 * - 但代码走到 `selected && typeof selected === "object"` 分支后，
 *   用 Object.entries(selected) 遍历组对象的属性名，结果找不到组
 * - canvas.selected_groups（复数）根本没机会被检查
 *
 * 修复方式：
 * 1. 先单独检查 canvas.selected_group 能否解析出选中的组
 * 2. 如果它是一个"组对象"（有 bounding/pos/id 等属性），直接包装成数组
 * 3. 再单独检查 canvas.selected_groups（复数），正确处理数组/Set/Map/对象
 * 4. 最后再走兜底：检查每个组的 selected 标记
 * 5. 前面每步找到结果就立即返回，不再往后走
 */
function selectedGroupsFromCanvas(canvas: AnyRecord | null | undefined, groups: any[]): any[] {
  // 同时读取“当前组”和“全部已选组”，不能找到一个后就提前结束。
  const mergedGroups = uniqueItems([
    // 合并单数组字段中的组框。
    ...resolveSelectedGroupsSource(canvas?.selected_group ?? canvas?.selectedGroup, groups),
    // 合并复数组字段中的全部组框。
    ...resolveSelectedGroupsSource(canvas?.selected_groups ?? canvas?.selectedGroups, groups),
    // 最后合并组对象自身的选中标记。
    ...groups.filter((group) => Boolean(group?.selected || group?.is_selected || group?._selected))
  ])
  // 找到任何组框后返回完整的合并结果。
  if (mergedGroups.length > 0) return mergedGroups

  // ---------------------------------------------------------------
  // 第1步：检查 canvas.selected_group（单数）
  // ---------------------------------------------------------------
  const sg = canvas?.selected_group ?? canvas?.selectedGroup

  // 如果是 Set
  if (sg instanceof Set) {
    const r = Array.from(sg.values()).map((item) => resolveSelectedGroup(item, groups)).filter(Boolean)
    if (r.length > 0) return r
  }

  // 如果是 Map
  if (sg instanceof Map) {
    const r = Array.from(sg.entries())
      .map(([key, value]) => resolveSelectedGroupEntry(key, value, groups))
      .filter(Boolean)
    if (r.length > 0) return r
  }

  // 如果是数组
  if (Array.isArray(sg)) {
    const r = sg.map((item) => resolveSelectedGroup(item, groups)).filter(Boolean)
    if (r.length > 0) return r
  }

  // 最关键：如果 selected_group 是一个"组对象"（有 bounding/pos/id 等属性）
  // 那么就把它当作选中了 1 个组来处理
  if (isGroupObject(sg)) {
    const resolved = resolveSelectedGroup(sg, groups)
    if (resolved) return [resolved]
  }

  // ---------------------------------------------------------------
  // 第2步：检查 canvas.selected_groups（复数），可能存了全部选中的组
  // ---------------------------------------------------------------
  const sgs = canvas?.selected_groups ?? canvas?.selectedGroups
  if (sgs !== null && sgs !== undefined) {
    // 数组
    if (Array.isArray(sgs)) {
      const r = sgs.map((item) => resolveSelectedGroup(item, groups)).filter(Boolean)
      if (r.length > 0) return r
    }
    // Set
    if (sgs instanceof Set) {
      const r = Array.from(sgs.values()).map((item) => resolveSelectedGroup(item, groups)).filter(Boolean)
      if (r.length > 0) return r
    }
    // Map
    if (sgs instanceof Map) {
      const r = Array.from(sgs.entries())
        .map(([key, value]) => resolveSelectedGroupEntry(key, value, groups))
        .filter(Boolean)
      if (r.length > 0) return r
    }
    // 普通对象 { id: true, id2: true, ... } 或 { id: groupObj, ... }
    if (typeof sgs === "object" && !Array.isArray(sgs) && !(sgs instanceof Set) && !(sgs instanceof Map)) {
      const r = Object.entries(sgs)
        .map(([key, value]) => resolveSelectedGroupEntry(key, value, groups))
        .filter(Boolean)
      if (r.length > 0) return r
    }
  }

  // ---------------------------------------------------------------
  // 第3步：兜底——检查每个组自己的 selected 标记
  // ---------------------------------------------------------------
  const selfSelected = groups.filter((group) =>
    Boolean(group?.selected || group?.is_selected || group?._selected)
  )
  if (selfSelected.length > 0) {
    return selfSelected
  }

  // 实在找不到，返回空数组
  return []
}

// 把 ComfyUI 不同格式的组选中数据统一转换成组对象数组。
function resolveSelectedGroupsSource(source: unknown, groups: any[]): any[] {
  // 没有数据时返回空数组。
  if (source === null || source === undefined) return []
  // 数组和 Set 都按单个值解析。
  if (Array.isArray(source) || source instanceof Set) {
    // 读取数组或 Set 中保存的每个组。
    const values = Array.isArray(source) ? source : Array.from(source.values())
    // 解析后去掉无效结果。
    return values.map((item) => resolveSelectedGroup(item, groups)).filter(Boolean)
  }
  // Map 使用键和值共同解析。
  if (source instanceof Map) {
    // 返回 Map 中所有有效组对象。
    return Array.from(source.entries())
      .map(([key, value]) => resolveSelectedGroupEntry(key, value, groups))
      .filter(Boolean)
  }
  // 一个完整组对象直接作为单个已选组处理。
  if (isGroupObject(source)) {
    // 尝试映射到工作流中的真实组对象。
    const group = resolveSelectedGroup(source, groups)
    // 映射成功后返回单元素数组。
    return group ? [group] : []
  }
  // 普通对象通常是“组编号到选中状态”的映射表。
  if (typeof source === "object") {
    // 解析映射表中的全部有效组对象。
    return Object.entries(source as AnyRecord)
      .map(([key, value]) => resolveSelectedGroupEntry(key, value, groups))
      .filter(Boolean)
  }
  // 字符串或数字可能直接表示组编号。
  const group = resolveSelectedGroup(source, groups)
  // 找到组时返回单元素数组。
  return group ? [group] : []
}

/**
 * 判断一个对象"看起来像组对象"还是"键值映射表"
 *
 * 组对象通常有：
 * - bounding / bounds（包围盒坐标）
 * - computeInsideNodes / recomputeInsideNodes（组计算方法）
 * - _nodes（组内子节点列表）
 * - 或同时有 id + (pos/size)
 *
 * 而 { "5": true, "7": true } 这种是键值映射，不是组对象
 */
function isGroupObject(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value) || value instanceof Set || value instanceof Map) {
    return false
  }
  const obj = value as AnyRecord
  return Boolean(
    obj.bounding ||                    // LiteGraph 组的包围盒坐标数组
    obj.bounds ||                      // 另一种命名
    obj.computeInsideNodes ||          // 组有计算内部节点的方法
    obj.recomputeInsideNodes ||
    obj._nodes ||                      // 组直接持有子节点
    (typeof obj.id !== "undefined" && (obj.pos || obj.size))  // 有 id 且有位置/尺寸
  )
}

function resolveSelectedEntry(key: unknown, value: unknown, nodes: any[], groups: any[]): any | null {
  if (value === false || value === 0 || value === "false") {
    return null
  }
  if (value === true || value === 1 || value === "true" || value === null || value === undefined) {
    return findNodeById(nodes, key) ?? findGroupById(groups, key)
  }
  return resolveSelectedNode(value, nodes, groups) ?? findNodeById(nodes, key) ?? findGroupById(groups, key)
}

function resolveSelectedNode(value: unknown, nodes: any[], groups: any[]): any | null {
  if (!value) {
    return null
  }

  if (typeof value === "string" || typeof value === "number") {
    return findNodeById(nodes, value) ?? findGroupById(groups, value)
  }

  if (typeof value === "object") {
    const record = value as AnyRecord
    const candidate = record.node ?? record.group ?? record.item ?? record.value ?? record.ref ?? record
    return unwrapSelectionCandidate(candidate)
  }

  return null
}

function resolveSelectedGroupEntry(key: unknown, value: unknown, groups: any[]): any | null {
  if (value === false || value === 0 || value === "false") {
    return null
  }
  if (value === true || value === 1 || value === "true" || value === null || value === undefined) {
    return findGroupById(groups, key)
  }
  return resolveSelectedGroup(value, groups) ?? findGroupById(groups, key)
}

function resolveSelectedGroup(value: unknown, groups: any[]): any | null {
  if (!value) {
    return null
  }

  if (typeof value === "string" || typeof value === "number") {
    return findGroupById(groups, value)
  }

  if (typeof value === "object") {
    const candidate = unwrapSelectionCandidate(value as AnyRecord)
    return isGroupLike(candidate) ? candidate : null
  }

  return null
}

function unwrapSelectionCandidate(candidate: any): any {
  let cursor = candidate
  for (let index = 0; index < 4; index += 1) {
    if (!cursor || typeof cursor !== "object") {
      return cursor
    }
    const next = cursor.node ?? cursor.group ?? cursor.item ?? cursor.value ?? cursor.ref
    if (!next || next === cursor) {
      return cursor
    }
    cursor = next
  }
  return cursor
}

function findNodeById(nodes: any[], id: unknown): any | null {
  const idText = String(id)
  return (
    nodes.find((node) => {
      return String(node?.id) === idText || String(node?.graph_node_id) === idText || String(node?.title) === idText
    }) ?? null
  )
}

function findGroupById(groups: any[], id: unknown): any | null {
  const idText = String(id)
  return (
    groups.find((group) => {
      return String(group?.id) === idText || String(group?._id) === idText || String(group?.title) === idText
    }) ?? null
  )
}

function uniqueItems(items: Array<any | null>): any[] {
  const seen = new Set<any>()
  const result: any[] = []
  for (const item of items) {
    if (!item || seen.has(item)) {
      continue
    }
    seen.add(item)
    result.push(item)
  }
  return result
}

export function normalizeComfyNode(node: any, context: GraphContext): AlignItem | null {
  const resolvedNode = resolveTransformTarget(node)
  const isGroup = isGroupLike(node)
  const bounds = readBounds(resolvedNode)
  const position = readNodePosition(resolvedNode, bounds)
  const size = readNodeSize(resolvedNode, bounds)
  const id = node?.id ?? node?.graph_node_id ?? node?.title

  if (id === undefined || id === null) {
    return null
  }

  const isSubgraphNode =
    Boolean(node?.subgraph) || Boolean(node?.is_subgraph) || String(node?.type ?? "").toLowerCase().includes("subgraph")

  return normalizeItem({
    id,
    graphId: context.graphId,
    type: isGroup ? "group" : isSubgraphNode ? "subgraph-node" : "node",
    ref: node,
    x: Number(position.x ?? 0),
    y: Number(position.y ?? 0),
    width: Number(size.width ?? 140),
    height: Number(size.height ?? 80),
    locked: Boolean(node?.locked),
    collapsed: Boolean(node?.collapsed)
  })
}

export function readTransformState(node: any): AlignTransform | null {
  const resolvedNode = resolveTransformTarget(node)
  const bounds = readBounds(resolvedNode)
  const position = readNodePosition(resolvedNode, bounds)
  const size = readNodeSize(resolvedNode, bounds)
  const id = resolvedNode?.id ?? node?.id ?? node?.graph_node_id ?? node?.title ?? "node"

  return {
    locatorId: String(id),
    x: Number(position.x ?? 0),
    y: Number(position.y ?? 0),
    width: Number(size.width ?? 140),
    height: Number(size.height ?? 80)
  }
}

export function transformMatches(node: any, transform: AlignTransform): boolean {
  return transformTargetsForNode(node).some((target) => {
    const state = readTransformState(target)
    if (!state) {
      return false
    }
    return (
      nearlyEqual(state.x, transform.x) &&
      nearlyEqual(state.y, transform.y) &&
      nearlyEqual(state.width, transform.width) &&
      nearlyEqual(state.height, transform.height)
    )
  })
}

function nearlyEqual(a: number, b: number): boolean {
  return Math.abs(Number(a) - Number(b)) < 0.5
}

function resolveTransformTarget(node: any): any {
  if (!node || typeof node !== "object") {
    return node
  }

  return (
    collectTransformTargets(node).find((candidate) => {
      if (!candidate || typeof candidate !== "object") {
        return false
      }
      return Boolean(
        candidate.pos ||
          candidate.position ||
          candidate._pos ||
          candidate.layout?.position ||
          candidate.state?.position ||
          candidate.x !== undefined ||
          candidate.y !== undefined ||
          candidate.bounding ||
          candidate.bounds
      )
    }) ?? node
  )
}

function isGroupLike(item: any): boolean {
  return Boolean(item?.bounding || item?.computeInsideNodes || item?.recomputeInsideNodes)
}

function vectorLike(value: any): any | null {
  return value && typeof value === "object" && typeof value.length === "number" && value.length >= 2 ? value : null
}

function readBounds(node: any): { x: number; y: number; width: number; height: number } | null {
  const bounding = vectorLike(node?.bounding) ?? vectorLike(node?.bounds)
  if (bounding) {
    return {
      x: Number(bounding[0] ?? 0),
      y: Number(bounding[1] ?? 0),
      width: Number(bounding[2] ?? 140),
      height: Number(bounding[3] ?? 80)
    }
  }

  const objectBounds = node?.bounding ?? node?.bounds
  if (objectBounds && typeof objectBounds === "object") {
    const position = readPositionObject(objectBounds)
    const size = readSizeObject(objectBounds)
    if (position || size) {
      const derivedWidth = Number(objectBounds.right) - Number(objectBounds.left)
      const derivedHeight = Number(objectBounds.bottom) - Number(objectBounds.top)
      return {
        x: Number(position?.x ?? objectBounds.left ?? 0),
        y: Number(position?.y ?? objectBounds.top ?? 0),
        width: finiteNumber(size?.width, finiteNumber(derivedWidth, 140)),
        height: finiteNumber(size?.height, finiteNumber(derivedHeight, 80))
      }
    }
  }

  return null
}

function finiteNumber(value: unknown, fallback: number): number {
  const numberValue = Number(value)
  return Number.isFinite(numberValue) ? numberValue : fallback
}

function readNodePosition(node: any, bounds: { x: number; y: number } | null): { x: number; y: number } {
  return (
    readPositionObject(node?.pos) ??
    readPositionObject(node?.position) ??
    readPositionObject(node?.positionAbsolute) ??
    readPositionObject(node?.computedPosition) ??
    readPositionObject(node?.internals?.positionAbsolute) ??
    readPositionObject(node?._pos) ??
    readPositionObject(node?.layout?.position) ??
    readPositionObject(node?.state?.position) ??
    readPositionObject(node?.data?.position) ??
    readPositionObject(node?.data?.node?.pos) ??
    readPositionObject(node?.data?.node?.position) ??
    bounds ?? {
      x: Number(node?.x ?? node?.left ?? 0),
      y: Number(node?.y ?? node?.top ?? 0)
    }
  )
}

function readNodeSize(node: any, bounds: { width: number; height: number } | null): { width: number; height: number } {
  return (
    readSizeObject(node?.size) ??
    readSizeObject(node?.dimensions) ??
    readSizeObject(node?.measured) ??
    readSizeObject(node?.computedSize) ??
    readSizeObject(node?.internals?.dimensions) ??
    readSizeObject(node?._size) ??
    readSizeObject(node?.layout?.size) ??
    readSizeObject(node?.state?.size) ??
    readSizeObject(node?.data?.size) ??
    readSizeObject(node?.data?.node?.size) ??
    readSizeObject(node?.data?.node?.dimensions) ??
    bounds ?? {
      width: Number(node?.width ?? node?.w ?? 140),
      height: Number(node?.height ?? node?.h ?? 80)
    }
  )
}

function readPositionObject(value: any): { x: number; y: number } | null {
  const vector = vectorLike(value)
  if (vector) {
    return { x: Number(vector[0] ?? 0), y: Number(vector[1] ?? 0) }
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

function readSizeObject(value: any): { width: number; height: number } | null {
  const vector = vectorLike(value)
  if (vector) {
    return { width: Number(vector[0] ?? 140), height: Number(vector[1] ?? 80) }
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

function writePositionObject(value: any, x: number, y: number): boolean {
  if (!value || typeof value !== "object") {
    return false
  }
  if (vectorLike(value)) {
    value[0] = x
    value[1] = y
    return true
  }
  if ("x" in value || "y" in value) {
    value.x = x
    value.y = y
    return true
  }
  if ("left" in value || "top" in value) {
    value.left = x
    value.top = y
    return true
  }
  return false
}

function writeSizeObject(value: any, width: number, height: number): boolean {
  if (!value || typeof value !== "object") {
    return false
  }
  if (vectorLike(value)) {
    value[0] = width
    value[1] = height
    return true
  }
  if ("width" in value || "height" in value) {
    value.width = width
    value.height = height
    return true
  }
  if ("w" in value || "h" in value) {
    value.w = width
    value.h = height
    return true
  }
  return false
}

function writeBoundsObject(value: any, transform: AlignTransform): boolean {
  if (!value || typeof value !== "object") {
    return false
  }
  if (vectorLike(value) && value.length >= 4) {
    value[0] = transform.x
    value[1] = transform.y
    value[2] = transform.width
    value[3] = transform.height
    return true
  }

  let changed = writePositionObject(value, transform.x, transform.y)
  changed = writeSizeObject(value, transform.width, transform.height) || changed
  if ("right" in value || "bottom" in value) {
    value.right = transform.x + transform.width
    value.bottom = transform.y + transform.height
    changed = true
  }
  return changed
}

export function applyNodeTransform(node: any, transform: AlignTransform): void {
  for (const target of transformTargetsForNode(node)) {
    applyNodeTransformToTarget(target, transform)
  }
}

function transformTargetsForNode(node: any): any[] {
  const resolved = resolveTransformTarget(node)
  const targets = [node, resolved, ...collectTransformTargets(node)]
  const seen = new Set<any>()
  return targets.filter((target) => {
    if (!target || typeof target !== "object" || seen.has(target)) {
      return false
    }
    seen.add(target)
    return true
  })
}

function collectTransformTargets(node: any): any[] {
  const targets: any[] = []
  const seen = new Set<any>()

  const visit = (candidate: any, depth: number) => {
    if (!candidate || typeof candidate !== "object" || seen.has(candidate) || depth > 4) {
      return
    }
    seen.add(candidate)
    targets.push(candidate)

    for (const next of nestedNodeCandidates(candidate)) {
      visit(next, depth + 1)
    }
  }

  visit(node, 0)
  return targets
}

function nestedNodeCandidates(node: any): any[] {
  if (!node || typeof node !== "object") {
    return []
  }

  return [
    node.node,
    node._node,
    node.__node,
    node.rawNode,
    node.liteGraphNode,
    node.litegraphNode,
    node.comfyNode,
    node.value,
    node.ref,
    node.item,
    node.target,
    node.internals?.userNode,
    node.internals?.userNode?.node,
    node.internals?.userNode?._node,
    node.internals?.userNode?.rawNode,
    node.internals?.userNode?.liteGraphNode,
    node.internals?.userNode?.litegraphNode,
    node.internals?.userNode?.comfyNode,
    node.internals?.userNode?.data?.node,
    node.internals?.userNode?.data?._node,
    node.internals?.userNode?.data?.rawNode,
    node.internals?.userNode?.data?.liteGraphNode,
    node.internals?.userNode?.data?.litegraphNode,
    node.internals?.userNode?.data?.comfyNode,
    node.data?.node,
    node.data?._node,
    node.data?.rawNode,
    node.data?.liteGraphNode,
    node.data?.litegraphNode,
    node.data?.comfyNode,
    node.data?.value,
    node.data?.ref,
    node.data?.item,
    node.data?.target,
    node.data?.node?.node,
    node.data?.node?._node,
    node.data?.node?.rawNode,
    node.data?.node?.liteGraphNode,
    node.data?.node?.litegraphNode,
    node.data?.node?.comfyNode,
    node.data?.node?.data?.node,
    node.data?.node?.data?._node,
    node.data?.node?.data?.rawNode,
    node.data?.node?.data?.liteGraphNode,
    node.data?.node?.data?.litegraphNode,
    node.data?.node?.data?.comfyNode
  ].filter(Boolean)
}

function applyNodeTransformToTarget(node: any, transform: AlignTransform): void {
  assignLiteGraphPositionAndSize(node, transform)

  const wroteBounds = writeBoundsObject(node.bounding, transform) || writeBoundsObject(node.bounds, transform)
  let wrotePosition = writePositionObject(node.pos, transform.x, transform.y)
  wrotePosition = writePositionObject(node.position, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.positionAbsolute, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.computedPosition, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.internals?.positionAbsolute, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node._pos, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.layout?.position, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.state?.position, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.data?.position, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.data?.node?.pos, transform.x, transform.y) || wrotePosition
  wrotePosition = writePositionObject(node.data?.node?.position, transform.x, transform.y) || wrotePosition

  let wroteSize = writeSizeObject(node.size, transform.width, transform.height)
  wroteSize = writeSizeObject(node.dimensions, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.measured, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.computedSize, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.internals?.dimensions, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node._size, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.layout?.size, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.state?.size, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.data?.size, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.data?.node?.size, transform.width, transform.height) || wroteSize
  wroteSize = writeSizeObject(node.data?.node?.dimensions, transform.width, transform.height) || wroteSize

  replaceObjectPosition(node, transform)
  replaceObjectSize(node, transform)

  if (!wroteBounds && !wrotePosition) {
    node.x = transform.x
    node.y = transform.y
    node.position = { x: transform.x, y: transform.y }
  }

  if (!wroteBounds && !wroteSize) {
    node.width = transform.width
    node.height = transform.height
    node.dimensions = { width: transform.width, height: transform.height }
  }

  safeInvoke(node, "setPosition", positionPayloadForNode(node, transform))
  safeInvoke(node, "setPos", transform.x, transform.y)
  safeInvoke(node, "setSize", sizePayloadForNode(node, transform))
  safeInvoke(node, "onResize", [transform.width, transform.height])
  safeInvoke(node, "setDirty")
  safeInvoke(node, "setDirtyCanvas", true, true)
}

function assignLiteGraphPositionAndSize(node: any, transform: AlignTransform): void {
  if (!node || typeof node !== "object") {
    return
  }

  if (node.pos && typeof node.pos === "object" && vectorLike(node.pos)) {
    try {
      node.pos = [transform.x, transform.y]
    } catch (error) {
      console.warn("[SmartAlign] assigning node.pos failed", error)
    }
  }

  if (node.size && typeof node.size === "object" && vectorLike(node.size)) {
    try {
      node.size = [transform.width, transform.height]
    } catch (error) {
      console.warn("[SmartAlign] assigning node.size failed", error)
    }
  }
}

function replaceObjectPosition(node: any, transform: AlignTransform): void {
  replacePositionProperty(node, "position", transform)
  replacePositionProperty(node, "positionAbsolute", transform)
  replacePositionProperty(node, "computedPosition", transform)
  replacePositionProperty(node?._pos && !vectorLike(node._pos) ? node : null, "_pos", transform)
  replacePositionProperty(node?.layout, "position", transform)
  replacePositionProperty(node?.state, "position", transform)
  replacePositionProperty(node?.data, "position", transform)
}

function replacePositionProperty(target: any, key: string, transform: AlignTransform): void {
  if (!target || !target[key] || typeof target[key] !== "object" || vectorLike(target[key])) {
    return
  }
  if ("x" in target[key] || "y" in target[key]) {
    target[key] = { ...target[key], x: transform.x, y: transform.y }
    return
  }
  if ("left" in target[key] || "top" in target[key]) {
    target[key] = { ...target[key], left: transform.x, top: transform.y }
  }
}

function replaceObjectSize(node: any, transform: AlignTransform): void {
  replaceSizeProperty(node, "dimensions", transform)
  replaceSizeProperty(node, "measured", transform)
  replaceSizeProperty(node, "computedSize", transform)
  replaceSizeProperty(node?.internals, "dimensions", transform)
  replaceSizeProperty(node?.layout, "size", transform)
  replaceSizeProperty(node?.state, "size", transform)
  replaceSizeProperty(node?.data, "size", transform)
}

function replaceSizeProperty(target: any, key: string, transform: AlignTransform): void {
  if (!target || !target[key] || typeof target[key] !== "object" || vectorLike(target[key])) {
    return
  }
  if ("width" in target[key] || "height" in target[key]) {
    target[key] = { ...target[key], width: transform.width, height: transform.height }
    return
  }
  if ("w" in target[key] || "h" in target[key]) {
    target[key] = { ...target[key], w: transform.width, h: transform.height }
  }
}

function positionPayloadForNode(node: any, transform: AlignTransform): [number, number] | { x: number; y: number } {
  if (node?.position && !vectorLike(node.position)) {
    return { x: transform.x, y: transform.y }
  }
  return [transform.x, transform.y]
}

function sizePayloadForNode(node: any, transform: AlignTransform): [number, number] | { width: number; height: number } {
  if (node?.dimensions && !vectorLike(node.dimensions)) {
    return { width: transform.width, height: transform.height }
  }
  return [transform.width, transform.height]
}

function safeInvoke(target: any, method: string, ...args: any[]): void {
  const fn = target?.[method]
  if (typeof fn !== "function") {
    return
  }
  try {
    fn.apply(target, args)
  } catch (error) {
    console.warn(`[SmartAlign] ${method} failed`, error)
  }
}

export function refreshGraph(app: any, context: GraphContext): void {
  const canvas = app?.canvas
  const graph = context.graph as AnyRecord | null

  releaseCanvasInteraction(canvas)
  graph?.setDirtyCanvas?.(true, true)
  graph?.change?.()
  graph?.setDirty?.()
  graph?.afterChange?.()
  canvas?.setDirty?.(true, true)
  canvas?.setDirtyCanvas?.(true, true)
  canvas?.setDirtyCanvas?.(true)
  canvas?.draw?.(true, true)
  canvas?.draw?.(true)
  app?.graph?.setDirtyCanvas?.(true, true)
}

function releaseCanvasInteraction(canvas: AnyRecord | null | undefined): void {
  if (!canvas || typeof canvas !== "object") {
    return
  }

  for (const key of [
    "pointer_is_down",
    "is_mouse_down",
    "mouse_is_down",
    "dragging",
    "dragging_canvas",
    "dragging_node",
    "dragging_rectangle",
    "selected_dragging",
    "resizing_node",
    "node_dragged",
    "node_capturing_input"
  ]) {
    if (key in canvas && typeof canvas[key] !== "function") {
      canvas[key] = false
    }
  }

  if ("pointerDown" in canvas && typeof canvas.pointerDown !== "function") {
    canvas.pointerDown = false
  }
  if ("last_mouseclick" in canvas) {
    canvas.last_mouseclick = 0
  }
}

export function showToast(app: any, message: string, type: string): void {
  const api = app?.extensionManager?.toast ?? app?.ui?.toast
  if (api?.add) {
    api.add({ severity: type, summary: "Smart Align", detail: message, life: 2500 })
    return
  }
  console[type === "error" ? "error" : type === "warning" ? "warn" : "log"](`[SmartAlign] ${message}`)
}

export function byLocator(items: AlignItem[], locatorId: string): AlignItem | undefined {
  return items.find((item) => item.locatorId === locatorId)
}
