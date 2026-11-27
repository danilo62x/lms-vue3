<template>
  <!-- List layout -->
  <RouterLink
    v-if="layout === 'list'"
    :to="`/curso/${course.slug}`"
    class="surface-card group flex flex-col gap-4 rounded-2xl border p-4 transition hover:shadow-theme-md sm:flex-row"
  >
    <div class="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 sm:w-56">
      <img :src="cover" :alt="course.title" loading="lazy" class="h-full w-full object-cover" />
    </div>
    <div class="flex flex-1 flex-col">
      <div class="flex items-center gap-2">
        <LevelPill :level="course.level" />
        <span
          v-if="course.bestseller"
          class="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
        >
          {{ t('common.bestseller') }}
        </span>
      </div>
      <h3 class="mt-2 font-semibold text-heading group-hover:text-brand-600">{{ course.title }}</h3>
      <p class="mt-1 line-clamp-2 text-sm text-muted">{{ course.subtitle }}</p>
      <p v-if="instructor" class="mt-2 text-xs text-muted">{{ t('common.by') }} {{ instructor.name }}</p>
      <div class="mt-2">
        <component :is="metaBlock" />
      </div>
      <div class="mt-auto flex items-center justify-between pt-3">
        <RatingStars :rating="course.rating" :count="course.reviewsCount" :size="14" show-value />
        <PriceTag :price="course.price" :price-old="course.priceOld" size="sm" />
      </div>
    </div>
  </RouterLink>

  <!-- Grid layout -->
  <RouterLink
    v-else
    :to="`/curso/${course.slug}`"
    class="surface-card group flex flex-col overflow-hidden rounded-2xl border transition hover:shadow-theme-md"
  >
    <div class="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
      <img
        :src="cover"
        :alt="course.title"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div class="absolute left-3 top-3 flex flex-col gap-1.5">
        <span v-if="course.isNew" class="rounded-full bg-success-500 px-2.5 py-1 text-xs font-semibold text-white">
          {{ t('common.new') }}
        </span>
        <span
          v-if="course.bestseller && !course.isNew"
          class="rounded-full bg-brand-500 px-2.5 py-1 text-xs font-semibold text-white"
        >
          {{ t('common.bestseller') }}
        </span>
      </div>
      <span
        v-if="course.price === 0"
        class="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-success-600 shadow-theme-sm backdrop-blur dark:bg-gray-dark/90"
      >
        {{ t('common.free') }}
      </span>
    </div>
    <div class="flex flex-1 flex-col p-4">
      <div class="flex items-center justify-between gap-2">
        <LevelPill :level="course.level" />
        <RatingStars :rating="course.rating" :size="13" show-value />
      </div>
      <h3 class="mt-2.5 line-clamp-2 font-semibold text-heading group-hover:text-brand-600">{{ course.title }}</h3>
      <p v-if="instructor" class="mt-1 text-xs text-muted">{{ t('common.by') }} {{ instructor.name }}</p>
      <div class="mt-2.5">
        <component :is="metaBlock" />
      </div>
      <div class="mt-auto pt-3">
        <PriceTag :price="course.price" :price-old="course.priceOld" size="sm" />
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Course } from '@/data/types'
import { courseCover, totalLessons } from '@/data/courses'
import { getInstructor } from '@/data/categories'
import { formatHours } from '@/lib/format'
import PriceTag from '@/components/ui/PriceTag.vue'
import LevelPill from '@/components/ui/LevelPill.vue'
import RatingStars from '@/components/ui/RatingStars.vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    course: Course
    layout?: 'grid' | 'list'
  }>(),
  { layout: 'grid' }
)

const { t, locale } = useI18n()

const instructor = computed(() => getInstructor(props.course.instructorId))
const cover = computed(() => courseCover(props.course.slug))
const lessons = computed(() => totalLessons(props.course))

const metaBlock = computed(() => () =>
  h('div', { class: 'flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted' }, [
    h('span', { class: 'inline-flex items-center gap-1' }, [
      h(IconBase, { name: 'clock', size: 13 }),
      ` ${formatHours(props.course.hours, locale.value)}`,
    ]),
    h('span', { class: 'inline-flex items-center gap-1' }, [
      h(IconBase, { name: 'list', size: 13 }),
      ` ${t('course.lessonsCount', { count: lessons.value })}`,
    ]),
  ])
)
</script>
