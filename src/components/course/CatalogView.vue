<template>
  <div class="grid gap-8 lg:grid-cols-[280px_1fr]">
    <div class="hidden lg:block">
      <FilterSidebar :filters="filters" :hide-category="hideCategory" @change="patch" @clear="clear" />
    </div>

    <div>
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-muted">
          {{ t('catalog.showing', { count: pageItems.length, total: filtered.length }) }}
        </p>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="flex h-10 items-center gap-2 rounded-lg border border-themed px-3.5 text-sm font-medium text-body lg:hidden"
            @click="mobileFilters = true"
          >
            <IconBase name="sliders" :size="16" /> {{ t('common.filters') }}
          </button>
          <div class="hidden items-center rounded-lg border border-themed sm:flex">
            <button
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-l-lg"
              :class="view === 'grid' ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'text-muted'"
              aria-label="Grid"
              @click="view = 'grid'"
            >
              <IconBase name="grid" :size="18" />
            </button>
            <button
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-r-lg"
              :class="view === 'list' ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'text-muted'"
              aria-label="List"
              @click="view = 'list'"
            >
              <IconBase name="list" :size="18" />
            </button>
          </div>
          <SortDropdown v-model="sort" />
        </div>
      </div>

      <EmptyState
        v-if="pageItems.length === 0"
        icon="search"
        :title="t('catalog.empty')"
        :description="t('catalog.emptyDesc')"
      />
      <div v-else :class="view === 'grid' ? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3' : 'flex flex-col gap-4'">
        <CourseCard v-for="c in pageItems" :key="c.id" :course="c" :layout="view" />
      </div>

      <div v-if="totalPages > 1" class="mt-10">
        <Pagination :page="Math.min(page, totalPages)" :total-pages="totalPages" @change="page = $event" />
      </div>
    </div>

    <!-- Mobile filters drawer -->
    <div v-if="mobileFilters" class="fixed inset-0 z-[70] lg:hidden">
      <div class="absolute inset-0 bg-gray-900/50" @click="mobileFilters = false" />
      <div class="absolute inset-y-0 left-0 w-80 max-w-[85%] overflow-y-auto bg-white p-4 dark:bg-gray-dark">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="text-base font-semibold text-heading">{{ t('common.filters') }}</h2>
          <button type="button" class="text-muted" @click="mobileFilters = false">
            <IconBase name="x" :size="22" />
          </button>
        </div>
        <FilterSidebar :filters="filters" :hide-category="hideCategory" @change="patch" @clear="clear" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Course, SortKey } from '@/data/types'
import { filterCourses, sortCourses, paginate, type CourseFilters } from '@/data/query'
import CourseCard from './CourseCard.vue'
import FilterSidebar from './FilterSidebar.vue'
import SortDropdown from './SortDropdown.vue'
import Pagination from '@/components/ui/Pagination.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    source: Course[]
    initialFilters?: CourseFilters
    hideCategory?: boolean
  }>(),
  { initialFilters: () => ({}) }
)

const { t } = useI18n()

const PER_PAGE = 9

const filters = ref<CourseFilters>({ ...props.initialFilters })
const sort = ref<SortKey>('relevance')
const page = ref(1)
const view = ref<'grid' | 'list'>('grid')
const mobileFilters = ref(false)

// Reset when the source / initial filters change (e.g. new search query)
watch(
  () => [props.source, props.initialFilters],
  () => {
    filters.value = { ...props.initialFilters }
    page.value = 1
  }
)

const filtered = computed(() => sortCourses(filterCourses(props.source, filters.value), sort.value))
const totalPages = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
const pageItems = computed(() => paginate(filtered.value, Math.min(page.value, totalPages.value || 1), PER_PAGE))

function patch(p: Partial<CourseFilters>) {
  filters.value = { ...filters.value, ...p }
  page.value = 1
}

function clear() {
  filters.value = props.hideCategory ? { category: props.initialFilters.category } : {}
  page.value = 1
}
</script>
