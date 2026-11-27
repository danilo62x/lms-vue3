<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-heading">
        {{ query ? t('searchPage.title', { query }) : t('searchPage.titleEmpty') }}
      </h1>
      <p class="mt-2 text-muted">{{ t('searchPage.found', { count: results.length }) }}</p>
    </div>
    <CatalogList :key="query" :source="results" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { courses } from '@/data/courses'
import { searchCourses } from '@/data/query'
import CatalogList from '@/components/course/CatalogView.vue'

const { t } = useI18n()
const route = useRoute()

const query = computed(() => (route.query.q as string) ?? '')
const results = computed(() => (query.value ? searchCourses(courses, query.value) : courses))

usePageTitle(() => (query.value ? t('searchPage.title', { query: query.value }) : t('searchPage.titleEmpty')))
</script>
