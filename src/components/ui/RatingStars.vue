<template>
  <span class="inline-flex items-center gap-1.5" :class="className">
    <span class="relative inline-block" :style="{ width: `${size * 5}px`, height: `${size}px` }" aria-hidden>
      <span class="absolute inset-0 flex text-gray-300 dark:text-gray-600">
        <svg v-for="i in 5" :key="`e${i}`" :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </span>
      <span class="absolute inset-0 flex overflow-hidden text-warning-400" :style="{ width: `${pct}%` }">
        <svg v-for="i in 5" :key="`f${i}`" :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" :stroke-width="0">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </span>
    </span>
    <span v-if="showValue" class="text-sm font-medium text-heading">{{ rating.toFixed(1) }}</span>
    <span v-if="count != null" class="text-sm text-muted">({{ count }})</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    rating: number
    size?: number
    showValue?: boolean
    count?: number
    className?: string
  }>(),
  { size: 16, showValue: false, className: '' }
)

const pct = computed(() => Math.max(0, Math.min(100, (props.rating / 5) * 100)))
</script>
