<script setup lang="ts">
import { computed } from "vue"
import AlignButton from "./AlignButton.vue"
import { CommandService } from "@/services/command.service"
import { getAdapter, refreshAdapter } from "@/services/adapter.service"
import { spacingForAction } from "@/services/spacing.service"
import { usePanelStore } from "@/stores/panel.store"
import type { AlignAction } from "@/core/types"
// 使用统一选择规则判断节点间距还是组间距。
import { resolveEffectiveSelection } from "@/services/selection.service"

const panel = usePanelStore()
const horizontalSpacing = computed({
  get: () => panel.nodeHorizontalSpacing,
  set: (value: number) => panel.setNodeHorizontalSpacing(value)
})
const verticalSpacing = computed({
  get: () => panel.nodeVerticalSpacing,
  set: (value: number) => panel.setNodeVerticalSpacing(value)
})

const actions: Array<{
  action: AlignAction
  title: string
  icon: string
  area: string
}> = [
  { action: "align-top", title: "顶部对齐", icon: "align-top", area: "top-left" },
  { action: "distribute-horizontal-top", title: "横向分布并顶部对齐", icon: "three-vertical", area: "top-center" },
  { action: "stretch-top", title: "顶部拉伸", icon: "stretch-top", area: "top-right" },
  { action: "align-left", title: "左对齐", icon: "align-left", area: "left-top" },
  { action: "distribute-vertical", title: "纵向分布", icon: "three-horizontal", area: "left-center" },
  { action: "stretch-left", title: "左侧拉伸", icon: "stretch-left", area: "left-bottom" },
  { action: "align-right", title: "右对齐", icon: "align-right", area: "right-top" },
  { action: "stretch-horizontal", title: "横向双侧拉伸", icon: "stretch-horizontal", area: "right-center" },
  { action: "stretch-right", title: "右侧拉伸", icon: "stretch-right", area: "right-bottom" },
  { action: "align-bottom", title: "底部对齐", icon: "align-bottom", area: "bottom-left" },
  { action: "stretch-vertical", title: "统一高度", icon: "equal-height", area: "bottom-center" },
  { action: "stretch-bottom", title: "底部拉伸", icon: "stretch-bottom", area: "bottom-right" }
]

function execute(action: AlignAction) {
  const adapter = refreshAdapter()
  const context = adapter.getActiveGraphContext()
  // 读取 ComfyUI 返回的原始选择对象。
  const rawSelected = adapter.getSelectedItems(context)
  // 去掉已选组框中的内部节点，保证间距类型判断正确。
  const selected = resolveEffectiveSelection(adapter, context, rawSelected).items
  new CommandService(getAdapter()).execute(action, {
    reverse: panel.isAltPressed,
    spacing: spacingForAction(action, selected, panel)
  })

  if (panel.holdMode) {
    panel.suppressHoldOpenUntilKeyup()
    panel.closeAll()
  }
}

function hover(action: AlignAction | null) {
  panel.setHoveredAction(action)
}
</script>

<template>
  <section
    class="sa-align-panel"
    :class="{ 'is-alt': panel.isAltPressed }"
    :style="{ left: `${panel.position.x}px`, top: `${panel.position.y}px` }"
  >
    <AlignButton
      v-for="item in actions"
      :key="item.action"
      :class="`sa-area-${item.area}`"
      :action="item.action"
      :title="item.title"
      :icon="item.icon"
      :active="panel.hoveredAction === item.action"
      @trigger="execute"
      @hover="hover"
    />
    <label class="sa-spacing-control sa-spacing-horizontal">
      <span>横向间距</span>
      <input v-model.number="horizontalSpacing" type="number" min="0" max="999" step="1" />
    </label>
    <label class="sa-spacing-control sa-spacing-vertical">
      <span>纵向间距</span>
      <input v-model.number="verticalSpacing" type="number" min="0" max="999" step="1" />
    </label>
  </section>
</template>
