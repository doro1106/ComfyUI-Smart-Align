# ComfyUI-Smart-Align

ComfyUI-Smart-Align is a frontend extension for organizing ComfyUI workflow nodes. It adds a floating alignment panel for aligning, distributing, and stretching selected nodes, making large workflows cleaner and easier to maintain.

## Compatibility

This plugin is designed for both ComfyUI 1.0 and ComfyUI 2.0:

- ComfyUI 1.0: Uses a LiteGraph canvas adapter for node operations.
- ComfyUI 2.0: Uses a VueFlow canvas adapter for selected node reads and updates.
- Detects the active canvas version automatically and selects the matching adapter.
- Supports the root workflow, subgraph nodes selected in a parent graph, and the currently visible graph after entering a subgraph.

## Features

- Align nodes: left, horizontal center, right, top, vertical center, and bottom.
- Distribute nodes evenly along the horizontal or vertical axis.
- Stretch nodes to match width, height, or full size.
- Operate only on the currently visible graph layer to avoid accidental edits to invisible nested subgraphs.
- Keep undo snapshots with graph IDs and node locators so restores target the correct graph context.

## Installation

Place this repository under ComfyUI's `custom_nodes` directory:

```powershell
cd ComfyUI/custom_nodes
git clone <your-repo-url> zAlign
```

Restart ComfyUI. The frontend bundle `js/smart-align.js` is loaded automatically through `WEB_DIRECTORY`.

## Subgraph Behavior

The plugin treats `app.canvas?.graph` as the active graph. This matters for ComfyUI subgraphs:

- In the root graph, selected subgraph nodes behave like normal nodes.
- After entering a subgraph, operations apply only to the currently visible subgraph graph.
- Nested subgraphs use locator IDs in the form `graphId:nodeId` so local node IDs do not collide.
- Undo snapshots include the graph ID and restore only matching nodes in the relevant graph context.

## Development

```powershell
cd web
pnpm install
pnpm test
pnpm build
```

The Vite build emits `../js/smart-align.js`, which ComfyUI loads through `WEB_DIRECTORY`.

## Backend API

- `GET /smart-align/env`

## Notes

The Python side only registers web assets and the environment route. Geometry, alignment logic, and ComfyUI node mutations are handled in the frontend through shared graph adapters.

---

# ComfyUI-Smart-Align 中文介绍

ComfyUI-Smart-Align 是一个用于整理 ComfyUI 工作流节点的前端扩展。它提供浮动对齐面板，帮助你快速对齐、分布和拉伸选中的节点，让复杂工作流更整齐、更容易维护。

## 兼容性

本插件重点兼容 ComfyUI 1.0 和 ComfyUI 2.0：

- ComfyUI 1.0：通过 LiteGraph 画布适配器操作当前图中的节点。
- ComfyUI 2.0：通过 VueFlow 画布适配器读取和更新选中节点。
- 自动检测当前画布版本，并选择对应适配器。
- 支持根工作流、父级图中的子图节点，以及进入子图后的当前可见子图。

## 功能

- 对齐节点：左对齐、水平居中、右对齐、顶部对齐、垂直居中、底部对齐。
- 分布节点：按水平或垂直方向均匀分布选中节点。
- 拉伸节点：统一选中节点的宽度、高度或整体尺寸。
- 当前图操作：只处理当前可见图层，避免误改不可见的嵌套子图。
- 撤销快照：记录图 ID 和节点定位信息，尽量只恢复对应图上下文中的节点。

## 安装

将本仓库放入 ComfyUI 的 `custom_nodes` 目录：

```powershell
cd ComfyUI/custom_nodes
git clone <your-repo-url> zAlign
```

重启 ComfyUI 后，前端会通过 `WEB_DIRECTORY` 自动加载 `js/smart-align.js`。

## 子图行为

插件会把 `app.canvas?.graph` 视为当前活动图。这对 ComfyUI 子图很重要：

- 在根图中，选中的子图节点会像普通节点一样参与对齐。
- 进入子图后，操作只作用于当前可见的子图内部。
- 嵌套子图使用 `graphId:nodeId` 形式的定位 ID，避免局部节点 ID 冲突。
- 撤销快照包含图 ID，只在对应图上下文中恢复匹配节点。

## 开发

```powershell
cd web
pnpm install
pnpm test
pnpm build
```

Vite 构建会输出 `../js/smart-align.js`，ComfyUI 会通过 `WEB_DIRECTORY` 加载该文件。

## 后端接口

- `GET /smart-align/env`

## 说明

Python 端只负责注册 Web 资源和环境接口。节点几何计算、对齐逻辑和 ComfyUI 节点变更都在前端通过共享图适配器完成。
