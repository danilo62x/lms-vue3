<template>
  <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium" :class="STYLES[level]">
    {{ t(`level.${level}`) }}
  </span>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Level } from '@/data/types'

defineProps<{ level: Level }>()

const { t } = useI18n()

const STYLES: Record<Level, string> = {
  beginner: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500',
  intermediate: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
  advanced: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
}
</script>
