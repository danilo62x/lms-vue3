<template>
  <aside class="surface-card rounded-2xl border p-5">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="flex items-center gap-2 text-base font-semibold text-heading">
        <IconBase name="sliders" :size="18" /> {{ t('common.filters') }}
      </h2>
      <button type="button" class="text-xs font-medium text-brand-600 hover:text-brand-700" @click="emit('clear')">
        {{ t('catalog.filters.clearAll') }}
      </button>
    </div>

    <div v-if="!hideCategory" class="border-b border-themed py-5 first:pt-0 last:border-0">
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.filters.category') }}</h3>
      <div class="space-y-2.5">
        <label class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-themed accent-brand-500"
            :checked="!filters.category"
            @change="emit('change', { category: undefined })"
          />
          {{ t('common.viewAll') }}
        </label>
        <label v-for="c in categories" :key="c.slug" class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-themed accent-brand-500"
            :checked="filters.category === c.slug"
            @change="emit('change', { category: filters.category === c.slug ? undefined : c.slug })"
          />
          {{ t(`categories.${c.key}.name`) }}
        </label>
      </div>
    </div>

    <div class="border-b border-themed py-5 first:pt-0 last:border-0">
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.filters.level') }}</h3>
      <div class="space-y-2.5">
        <label v-for="lvl in LEVELS" :key="lvl" class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-themed accent-brand-500"
            :checked="filters.levels?.includes(lvl) ?? false"
            @change="toggleArray('levels', lvl)"
          />
          {{ t(`level.${lvl}`) }}
        </label>
      </div>
    </div>

    <div class="border-b border-themed py-5 first:pt-0 last:border-0">
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.filters.price') }}</h3>
      <div class="space-y-2.5">
        <label class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-themed accent-brand-500"
            :checked="filters.pricing?.includes('free') ?? false"
            @change="toggleArray('pricing', 'free')"
          />
          {{ t('catalog.filters.free') }}
        </label>
        <label class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-themed accent-brand-500"
            :checked="filters.pricing?.includes('paid') ?? false"
            @change="toggleArray('pricing', 'paid')"
          />
          {{ t('catalog.filters.paid') }}
        </label>
      </div>
    </div>

    <div class="border-b border-themed py-5 first:pt-0 last:border-0">
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.filters.rating') }}</h3>
      <div class="space-y-2.5">
        <label v-for="r in [4.5, 4, 3.5]" :key="r" class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="radio"
            name="rating"
            class="h-4 w-4 border-themed accent-brand-500"
            :checked="filters.minRating === r"
            @change="emit('change', { minRating: filters.minRating === r ? undefined : r })"
          />
          <span class="flex items-center gap-1">
            <IconBase name="star" :size="14" class="text-warning-400" />
            {{ t('catalog.filters.ratingMin', { n: r }) }}
          </span>
        </label>
      </div>
    </div>

    <div class="border-b border-themed py-5 first:pt-0 last:border-0">
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.filters.duration') }}</h3>
      <div class="space-y-2.5">
        <label v-for="d in durations" :key="d.label" class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="radio"
            name="duration"
            class="h-4 w-4 border-themed accent-brand-500"
            :checked="filters.maxHours === d.value"
            @change="emit('change', { maxHours: d.value })"
          />
          {{ d.label }}
        </label>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { categories } from '@/data/categories'
import type { CourseFilters } from '@/data/query'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{
  filters: CourseFilters
  hideCategory?: boolean
}>()

const emit = defineEmits<{
  (e: 'change', patch: Partial<CourseFilters>): void
  (e: 'clear'): void
}>()

const { t } = useI18n()

const LEVELS = ['beginner', 'intermediate', 'advanced']

const durations = computed(() => [
  { label: t('catalog.filters.anyDuration'), value: undefined },
  { label: t('catalog.filters.short'), value: 8 },
  { label: t('catalog.filters.medium'), value: 20 },
  { label: t('catalog.filters.long'), value: 999 },
])

function toggleArray(key: 'levels' | 'pricing', value: string) {
  const arr = props.filters[key] ?? []
  emit('change', { [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] })
}
</script>
