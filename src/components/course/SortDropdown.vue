<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="flex h-10 items-center gap-2 rounded-lg border border-themed px-3.5 text-sm font-medium text-body transition hover:text-heading"
      @click="open = !open"
    >
      <span class="text-muted">{{ t('catalog.sortBy') }}:</span>
      <span class="text-heading">{{ t(current.label) }}</span>
      <IconBase name="chevron-down" :size="16" class="text-muted" />
    </button>
    <div v-if="open" class="surface-card absolute right-0 z-20 mt-2 w-52 rounded-xl border py-1 shadow-theme-lg">
      <button
        v-for="o in OPTIONS"
        :key="o.key"
        type="button"
        class="flex w-full items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
        :class="o.key === modelValue ? 'font-medium text-brand-600' : 'text-body'"
        @click="select(o.key)"
      >
        {{ t(o.label) }}
        <IconBase v-if="o.key === modelValue" name="check" :size="14" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import type { SortKey } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ modelValue: SortKey }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: SortKey): void }>()

const { t } = useI18n()

const OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'relevance', label: 'catalog.sort.relevance' },
  { key: 'popular', label: 'catalog.sort.popular' },
  { key: 'newest', label: 'catalog.sort.newest' },
  { key: 'rating', label: 'catalog.sort.rating' },
  { key: 'price-asc', label: 'catalog.sort.priceAsc' },
  { key: 'price-desc', label: 'catalog.sort.priceDesc' },
]

const open = ref(false)
const root = ref<HTMLElement | null>(null)

const current = computed(() => OPTIONS.find((o) => o.key === props.modelValue) ?? OPTIONS[0])

function select(key: SortKey) {
  emit('update:modelValue', key)
  open.value = false
}

function onClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('click', onClick))
onUnmounted(() => document.removeEventListener('click', onClick))
</script>
