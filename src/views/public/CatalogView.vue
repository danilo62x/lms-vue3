<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-heading">{{ t('catalog.title') }}</h1>
      <p class="mt-2 text-muted">{{ t('catalog.subtitle') }}</p>
    </div>
    <CatalogList :source="courses" :initial-filters="initialFilters" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { courses } from '@/data/courses'
import type { CourseFilters } from '@/data/query'
import CatalogList from '@/components/course/CatalogView.vue'

const { t } = useI18n()
usePageTitle(() => t('catalog.title'))
const route = useRoute()

const initialFilters = computed<CourseFilters>(() =>
  route.query.free === '1' ? { pricing: ['free'] } : {}
)
</script>
