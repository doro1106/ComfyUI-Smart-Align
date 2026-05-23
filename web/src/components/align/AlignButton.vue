<script setup lang="ts">
import type { AlignAction } from "@/core/types"

defineProps<{
  action: AlignAction
  title: string
  icon: string
  disabled?: boolean
  active?: boolean
}>()

defineEmits<{
  trigger: [action: AlignAction]
  hover: [action: AlignAction | null]
}>()
</script>

<template>
  <button
    type="button"
    class="sa-align-button"
    :class="{ 'is-active': active, 'is-disabled': disabled }"
    :title="title"
    :disabled="disabled"
    @pointerdown.stop
    @mousedown.stop
    @click.stop.prevent="$emit('trigger', action)"
    @mouseenter="$emit('hover', action)"
    @mouseleave="$emit('hover', null)"
  >
    <svg class="sa-align-glyph" viewBox="0 0 32 32" aria-hidden="true">
      <g v-if="icon === 'align-top'">
        <path d="M6 7h20" />
        <path d="M10 11v14" />
        <path d="M20 11v10" />
      </g>
      <g v-else-if="icon === 'align-v-center'">
        <path d="M8 10h16" />
        <path d="M8 16h16" />
        <path d="M8 22h16" />
      </g>
      <g v-else-if="icon === 'three-vertical'">
        <path d="M11 9v14" />
        <path d="M16 9v14" />
        <path d="M21 9v14" />
      </g>
      <g v-else-if="icon === 'three-horizontal'">
        <path d="M10 11h12" />
        <path d="M10 16h12" />
        <path d="M10 21h12" />
      </g>
      <g v-else-if="icon === 'stretch-top'">
        <path d="M8 7h16" />
        <rect x="11" y="13" width="10" height="12" rx="1.5" />
      </g>
      <g v-else-if="icon === 'align-left'">
        <path d="M7 6v20" />
        <path d="M11 11h14" />
        <path d="M11 19h10" />
      </g>
      <g v-else-if="icon === 'distribute-horizontal'">
        <path d="M7 8v16" />
        <path d="M25 8v16" />
        <path d="M12 11v10" />
        <path d="M16 9v14" />
        <path d="M20 11v10" />
      </g>
      <g v-else-if="icon === 'stretch-left'">
        <path d="M7 7v18" />
        <rect x="12" y="11" width="12" height="12" rx="1.5" />
      </g>
      <g v-else-if="icon === 'align-right'">
        <path d="M25 6v20" />
        <path d="M7 11h14" />
        <path d="M11 19h10" />
      </g>
      <g v-else-if="icon === 'stretch-horizontal'">
        <path d="M7 8v16" />
        <path d="M25 8v16" />
        <rect x="12" y="12" width="8" height="8" rx="1.5" />
      </g>
      <g v-else-if="icon === 'stretch-right'">
        <path d="M25 7v18" />
        <rect x="8" y="11" width="12" height="12" rx="1.5" />
      </g>
      <g v-else-if="icon === 'align-bottom'">
        <path d="M6 25h20" />
        <path d="M10 10v11" />
        <path d="M20 6v15" />
      </g>
      <g v-else-if="icon === 'align-h-center'">
        <path d="M8 7h16" />
        <path d="M16 11v10" />
        <rect x="11" y="14" width="10" height="8" rx="1.5" />
        <path d="M8 25h16" />
      </g>
      <g v-else-if="icon === 'equal-height'">
        <path d="M9 8h14" />
        <rect x="12" y="12" width="8" height="8" rx="1.5" />
        <path d="M9 24h14" />
      </g>
      <g v-else-if="icon === 'stretch-bottom'">
        <path d="M8 25h16" />
        <rect x="11" y="7" width="10" height="12" rx="1.5" />
      </g>
    </svg>
  </button>
</template>
