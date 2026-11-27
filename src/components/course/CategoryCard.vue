<template>
  <RouterLink
    :to="`/categoria/${category.slug}`"
    class="surface-card group flex items-start gap-4 rounded-2xl border p-5 transition hover:shadow-theme-md hover:-translate-y-0.5"
  >
    <span
      class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
      :class="ACCENT[category.color] ?? ACCENT.brand"
    >
      <IconBase :name="category.icon" :size="24" />
    </span>
    <div>
      <h3 class="font-semibold text-heading group-hover:text-brand-600">{{ t(`categories.${category.key}.name`) }}</h3>
      <p class="mt-0.5 text-sm text-muted">{{ t(`categories.${category.key}.description`) }}</p>
      <p class="mt-2 text-xs font-medium text-brand-600">{{ count }} {{ t('common.courses').toLowerCase() }}</p>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Category } from '@/data/types'
import { courses } from '@/data/courses'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ category: Category }>()

const { t } = useI18n()

const ACCENT: Record<string, string> = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-500',
  error: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
}

const count = computed(() => courses.filter((c) => c.category === props.category.slug).length)
</script>
