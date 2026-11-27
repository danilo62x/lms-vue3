<template>
  <div v-if="!category" class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
    <EmptyState icon="search" :title="t('catalog.empty')" :description="t('catalog.emptyDesc')" />
  </div>
  <div v-else class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('brand'), href: '/', icon: 'home' },
        { label: t('common.categories') },
        { label: name },
      ]"
    />
    <div class="mb-8 mt-4">
      <h1 class="text-3xl font-bold text-heading">{{ t('category.coursesIn', { name }) }}</h1>
      <p class="mt-2 text-muted">{{ t(`categories.${category.key}.description`) }}</p>
    </div>
    <CatalogList :source="courses" :initial-filters="{ category: slug }" hide-category />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { courses } from '@/data/courses'
import { getCategory } from '@/data/categories'
import CatalogList from '@/components/course/CatalogView.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t } = useI18n()
const route = useRoute()

const slug = computed(() => (route.params.slug as string) ?? '')
const category = computed(() => getCategory(slug.value))
const name = computed(() => (category.value ? t(`categories.${category.value.key}.name`) : slug.value))

usePageTitle(name)
</script>
