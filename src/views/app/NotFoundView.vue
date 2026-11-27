<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 text-center dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
    <p class="text-8xl font-bold text-brand-500">404</p>
    <h1 class="mt-4 text-2xl font-bold text-heading">{{ t('notFound.title') }}</h1>
    <p class="mt-2 max-w-md text-muted">{{ t('notFound.subtitle') }}</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <RouterLink to="/" class="flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600">
        <IconBase name="home" :size="16" /> {{ t('notFound.home') }}
      </RouterLink>
      <RouterLink to="/cursos" class="flex h-11 items-center gap-2 rounded-lg border border-themed px-6 text-sm font-medium text-body transition hover:text-heading">
        <IconBase name="search" :size="16" /> {{ t('notFound.browse') }}
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(() => '404')
</script>
