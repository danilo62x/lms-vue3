<template>
  <div>
    <PageHeader :title="t('myCourses.title')" :subtitle="t('myCourses.subtitle')" />

    <div class="mb-6 flex gap-1 border-b border-themed">
      <button
        v-for="tb in tabs"
        :key="tb.key"
        type="button"
        class="-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition"
        :class="filter === tb.key ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-muted hover:text-body'"
        @click="filter = tb.key"
      >
        {{ tb.label }}
      </button>
    </div>

    <EmptyState v-if="items.length === 0" icon="package" :title="t('myCourses.empty')" :description="t('myCourses.emptyDesc')">
      <template #action>
        <RouterLink to="/cursos" class="inline-flex h-10 items-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('dashboard.browseCourses') }}
        </RouterLink>
      </template>
    </EmptyState>

    <div v-else class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="{ course, enrollment, progress } in items" :key="course.id" class="surface-card flex flex-col overflow-hidden rounded-2xl border">
        <RouterLink :to="`/curso/${course.slug}`" class="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img :src="courseCover(course.slug)" :alt="course.title" class="h-full w-full object-cover" />
          <span
            v-if="progress === 100"
            class="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-success-500 px-2.5 py-1 text-xs font-semibold text-white"
          >
            <IconBase name="check" :size="12" /> {{ t('myCourses.completed') }}
          </span>
        </RouterLink>
        <div class="flex flex-1 flex-col p-4">
          <LevelPill :level="course.level" />
          <h3 class="mt-2 line-clamp-2 font-semibold text-heading">{{ course.title }}</h3>
          <p v-if="getInstructor(course.instructorId)" class="mt-1 text-xs text-muted">
            {{ t('common.by') }} {{ getInstructor(course.instructorId)?.name }}
          </p>
          <div class="mt-3">
            <ProgressBar
              :value="progress"
              show-label
              :label="t('myCourses.lessonsDone', { done: enrollmentStore.completedCount(course.slug), total: totalLessons(course) })"
            />
          </div>
          <button
            type="button"
            class="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium transition"
            :class="progress === 100 ? 'border border-themed text-body hover:text-heading' : 'bg-brand-500 text-white hover:bg-brand-600'"
            @click="router.push(`/app/curso/${course.slug}/aula/${enrollment.lastLessonId}`)"
          >
            <IconBase :name="progress === 100 ? 'refresh' : 'arrow-right'" :size="16" />
            {{ progress === 100 ? t('myCourses.review') : t('myCourses.continue') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useEnrollmentStore } from '@/stores/enrollment'
import { getCourse, courseCover, totalLessons } from '@/data/courses'
import { getInstructor } from '@/data/categories'
import PageHeader from '@/components/ui/PageHeader.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import LevelPill from '@/components/ui/LevelPill.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

type Filter = 'all' | 'inProgress' | 'completed'

const { t } = useI18n()
usePageTitle(() => t('myCourses.title'))
const router = useRouter()
const enrollmentStore = useEnrollmentStore()

const filter = ref<Filter>('all')

const tabs = computed<{ key: Filter; label: string }[]>(() => [
  { key: 'all', label: t('myCourses.all') },
  { key: 'inProgress', label: t('myCourses.inProgress') },
  { key: 'completed', label: t('myCourses.completed') },
])

const items = computed(() =>
  enrollmentStore.enrollments
    .map((e) => ({ enrollment: e, course: getCourse(e.courseSlug), progress: enrollmentStore.courseProgress(e.courseSlug) }))
    .filter((x): x is { enrollment: typeof x.enrollment; course: NonNullable<typeof x.course>; progress: number } => Boolean(x.course))
    .filter((x) => (filter.value === 'all' ? true : filter.value === 'completed' ? x.progress === 100 : x.progress < 100))
)
</script>
