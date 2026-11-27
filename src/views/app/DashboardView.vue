<template>
  <div>
    <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.welcome', { name: auth.user?.name ?? '' })" />

    <div class="grid grid-cols-2 gap-5 xl:grid-cols-4">
      <KpiCard :title="t('dashboard.kpis.enrolled')" :value="enrollments.length" icon="package" accent="brand" />
      <KpiCard :title="t('dashboard.kpis.inProgress')" :value="inProgress" icon="clock" accent="warning" />
      <KpiCard :title="t('dashboard.kpis.completed')" :value="completedCourses" icon="shield-check" accent="success" />
      <KpiCard :title="t('dashboard.kpis.hours')" :value="`${hoursStudied.toFixed(1)}h`" icon="trending-up" accent="brand" />
    </div>

    <div class="mt-5 grid gap-5 xl:grid-cols-3">
      <!-- Continue learning -->
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.continueLearning') }}</h3>
        <EmptyState v-if="continueCard.length === 0" icon="package" :title="t('dashboard.continueEmpty')">
          <template #action>
            <RouterLink to="/cursos" class="inline-flex h-10 items-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600">
              {{ t('dashboard.browseCourses') }}
            </RouterLink>
          </template>
        </EmptyState>
        <ul v-else class="mt-4 space-y-4">
          <li v-for="{ course, enrollment } in continueCard" :key="course.id">
            <button
              type="button"
              class="flex w-full items-center gap-4 rounded-xl border border-themed p-3 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800/50"
              @click="router.push(`/app/curso/${course.slug}/aula/${enrollment.lastLessonId}`)"
            >
              <img :src="courseCover(course.slug)" :alt="course.title" class="h-16 w-24 shrink-0 rounded-lg object-cover" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-semibold text-heading">{{ course.title }}</p>
                <p v-if="getInstructor(course.instructorId)" class="text-xs text-muted">
                  {{ t('common.by') }} {{ getInstructor(course.instructorId)?.name }}
                </p>
                <div class="mt-2">
                  <ProgressBar
                    :value="enrollmentStore.courseProgress(course.slug)"
                    size="sm"
                    show-label
                    :label="t('myCourses.lessonsDone', { done: enrollmentStore.completedCount(course.slug), total: totalLessons(course) })"
                  />
                </div>
              </div>
              <span class="hidden shrink-0 items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-xs font-medium text-white sm:flex">
                <IconBase name="arrow-right" :size="14" /> {{ t('myCourses.continue') }}
              </span>
            </button>
          </li>
        </ul>
      </div>

      <!-- Achievements -->
      <div class="surface-card rounded-2xl border p-5">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.achievements') }}</h3>
        <ul class="mt-4 space-y-3">
          <li
            v-for="a in ACHIEVEMENTS"
            :key="a.id"
            class="flex items-center gap-3 rounded-xl border border-themed p-3"
            :class="a.unlocked(stats) ? '' : 'opacity-50'"
          >
            <span
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              :class="a.unlocked(stats) ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400' : 'bg-gray-100 text-gray-400 dark:bg-gray-800'"
            >
              <IconBase :name="a.unlocked(stats) ? a.icon : 'lock'" :size="20" />
            </span>
            <div class="min-w-0">
              <p class="text-sm font-medium text-heading">{{ t(`achievements.${a.key}`) }}</p>
              <p class="truncate text-xs text-muted">
                {{ a.unlocked(stats) ? t(`achievements.${a.key}Desc`) : t('achievements.locked') }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Activity chart -->
    <div class="mt-5 grid gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-base font-semibold text-heading">{{ t('dashboard.activityTitle') }}</h3>
            <p class="text-xs text-muted">{{ t('dashboard.activitySubtitle') }}</p>
          </div>
        </div>
        <ApexChart
          type="area"
          :series="[{ name: t('dashboard.kpis.hours'), data: WEEK_MINUTES }]"
          :options="activityOptions"
          :height="260"
        />
      </div>

      <div class="surface-card flex flex-col rounded-2xl border p-5">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.weeklyGoal') }}</h3>
        <div class="mt-6 flex flex-1 flex-col items-center justify-center">
          <ApexChart type="radialBar" :series="[goalPercent]" :options="goalOptions" :height="220" />
          <p class="text-sm text-muted">{{ t('dashboard.goalProgress', { done: totalMinutes, goal: 300 }) }}</p>
        </div>
      </div>
    </div>

    <!-- Recommended -->
    <div class="mt-8">
      <h3 class="mb-4 text-lg font-semibold text-heading">{{ t('dashboard.recommended') }}</h3>
      <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <CourseCard v-for="c in recommended" :key="c.id" :course="c" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useEnrollmentStore } from '@/stores/enrollment'
import { getCourse, courses, courseCover, totalLessons } from '@/data/courses'
import { getInstructor } from '@/data/categories'
import { ACHIEVEMENTS } from '@/data/achievements'
import PageHeader from '@/components/ui/PageHeader.vue'
import KpiCard from '@/components/ui/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import CourseCard from '@/components/course/CourseCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const WEEK_DAYS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']
const WEEK_MINUTES = [25, 40, 0, 60, 35, 80, 50]

const { t } = useI18n()
usePageTitle(() => t('dashboard.title'))
const router = useRouter()
const auth = useAuthStore()
const enrollmentStore = useEnrollmentStore()

const enrollments = computed(() => enrollmentStore.enrollments)

const enrolledCourses = computed(() =>
  enrollments.value
    .map((e) => ({ enrollment: e, course: getCourse(e.courseSlug) }))
    .filter((x): x is { enrollment: typeof x.enrollment; course: NonNullable<typeof x.course> } => Boolean(x.course))
)

const completedLessons = computed(() => enrollments.value.reduce((s, e) => s + e.completedLessons.length, 0))
const completedCourses = computed(() => enrollments.value.filter((e) => enrollmentStore.courseProgress(e.courseSlug) === 100).length)
const inProgress = computed(
  () =>
    enrollments.value.filter((e) => {
      const p = enrollmentStore.courseProgress(e.courseSlug)
      return p > 0 && p < 100
    }).length
)
const hoursStudied = computed(() => (completedLessons.value * 8) / 60)

const stats = computed(() => ({
  enrolledCount: enrollments.value.length,
  completedLessons: completedLessons.value,
  completedCourses: completedCourses.value,
  hasPerfectQuiz: false,
}))

const totalMinutes = WEEK_MINUTES.reduce((a, b) => a + b, 0)
const goalPercent = Math.min(100, Math.round((totalMinutes / 300) * 100))

const activityOptions: ApexOptions = {
  chart: { type: 'area', sparkline: { enabled: false } },
  xaxis: { categories: WEEK_DAYS },
  yaxis: { labels: { formatter: (v) => `${Math.round(v)}m` } },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#465fff'],
}

const goalOptions = computed<ApexOptions>(() => ({
  plotOptions: {
    radialBar: { hollow: { size: '62%' }, dataLabels: { value: { fontSize: '22px', fontWeight: 700 }, name: { show: false } } },
  },
  labels: [t('dashboard.weeklyGoal')],
  colors: ['#465fff'],
}))

const recommended = computed(() =>
  courses
    .filter((c) => !enrollments.value.some((e) => e.courseSlug === c.slug))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)
)

const continueCard = computed(() =>
  enrolledCourses.value.filter((x) => enrollmentStore.courseProgress(x.course.slug) < 100).slice(0, 3)
)
</script>
