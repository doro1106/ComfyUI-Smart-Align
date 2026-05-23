export type AlignItemType = "node" | "group" | "subgraph-node"

export interface GraphContext {
  graph: unknown
  graphId: string | null
  isRoot: boolean
  depth: number
  parentSubgraphNode?: unknown
}

export interface AlignItem {
  id: string
  locatorId: string
  graphId: string | null
  type: AlignItemType
  ref: unknown
  x: number
  y: number
  width: number
  height: number
  left: number
  right: number
  top: number
  bottom: number
  centerX: number
  centerY: number
  locked?: boolean
  collapsed?: boolean
}

export interface AlignTransform {
  locatorId: string
  x: number
  y: number
  width: number
  height: number
}

export interface SnapshotItem {
  locatorId: string
  id: string
  x: number
  y: number
  width: number
  height: number
}

export interface OperationSnapshot {
  id: string
  graphId: string | null
  isRoot: boolean
  createdAt: number
  items: SnapshotItem[]
}

export type AlignAction =
  | "align-left"
  | "align-right"
  | "align-top"
  | "align-bottom"
  | "align-horizontal-center"
  | "align-vertical-center"
  | "distribute-horizontal"
  | "distribute-horizontal-top"
  | "distribute-vertical"
  | "stretch-left"
  | "stretch-right"
  | "stretch-top"
  | "stretch-bottom"
  | "stretch-horizontal"
  | "stretch-vertical"

export interface ExecuteOptions {
  reverse?: boolean
  spacing?: number
}
