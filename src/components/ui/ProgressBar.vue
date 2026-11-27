<template>
  <div class="w-full">
    <div v-if="showLabel" class="mb-1.5 flex items-center justify-between text-xs">
      <span v-if="label" class="text-muted">{{ label }}</span>
      <span class="font-medium text-heading">{{ pct }}%</span>
    </div>
    <div class="w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800" :class="height">
      <div class="h-full rounded-full transition-all duration-500" :class="barColor" :style="{ width: `${pct}%` }" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    size?: 'sm' | 'md'
    color?: 'brand' | 'success'
    showLabel?: boolean
    label?: string
  }>(),
  { size: 'md', color: 'brand', showLabel: false }
)

const COLORS = { brand: 'bg-brand-500', success: 'bg-success-500' }

const pct = computed(() => Math.max(0, Math.min(100, props.value)))
const height = computed(() => (props.size === 'sm' ? 'h-1.5' : 'h-2.5'))
const barColor = computed(() => (pct.value === 100 ? COLORS.success : COLORS[props.color]))
</script>
