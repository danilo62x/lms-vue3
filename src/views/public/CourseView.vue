<template>
  <div v-if="!course" class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
    <EmptyState icon="search" :title="t('catalog.empty')" :description="t('catalog.emptyDesc')" />
  </div>
  <div v-else>
    <!-- hero band -->
    <section class="bg-gradient-to-br from-gray-900 to-gray-800 text-white dark:from-gray-950 dark:to-gray-900">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div class="lg:col-span-2">
          <Breadcrumb
            :items="[
              { label: t('brand'), href: '/', icon: 'home' },
              { label: t('common.courses'), href: '/cursos' },
              { label: course.title },
            ]"
          />
          <div class="mt-4 flex flex-wrap items-center gap-2">
            <LevelPill :level="course.level" />
            <span v-if="course.bestseller" class="rounded-full bg-brand-500 px-2.5 py-1 text-xs font-semibold text-white">
              {{ t('common.bestseller') }}
            </span>
          </div>
          <h1 class="mt-3 text-3xl font-bold sm:text-4xl">{{ course.title }}</h1>
          <p class="mt-3 max-w-2xl text-lg text-gray-300">{{ course.subtitle }}</p>
          <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-300">
            <RatingStars :rating="course.rating" :size="16" show-value :count="course.reviewsCount" />
            <span class="flex items-center gap-1.5"><IconBase name="users" :size="15" /> {{ formatCompact(course.students, locale) }} {{ t('common.students') }}</span>
            <span class="flex items-center gap-1.5"><IconBase name="clock" :size="15" /> {{ formatHours(course.hours, locale) }}</span>
            <span v-if="instructor">{{ t('common.by') }} <span class="font-medium text-white">{{ instructor.name }}</span></span>
          </div>
        </div>
      </div>
    </section>

    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
      <!-- main -->
      <div class="lg:col-span-2">
        <div>
          <div class="flex gap-1 overflow-x-auto border-b border-themed no-scrollbar" role="tablist">
            <button
              v-for="(tb, i) in tabsMeta"
              :key="tb.label"
              type="button"
              role="tab"
              :aria-selected="tab === i"
              class="-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition"
              :class="
                tab === i
                  ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-muted hover:border-gray-300 hover:text-body dark:hover:border-gray-700'
              "
              @click="tab = i"
            >
              <IconBase v-if="tb.icon" :name="tb.icon" :size="16" />
              {{ tb.label }}
            </button>
          </div>

          <div class="pt-5 text-sm text-body" role="tabpanel">
            <!-- Overview -->
            <div v-if="tab === 0" class="space-y-8">
              <div>
                <h3 class="text-lg font-semibold text-heading">{{ t('course.whatYouLearn') }}</h3>
                <ul class="mt-4 grid gap-3 sm:grid-cols-2">
                  <li v-for="(item, i) in course.whatYouLearn" :key="i" class="flex items-start gap-2.5 text-sm text-body">
                    <IconBase name="check" :size="18" class="mt-0.5 shrink-0 text-success-500" />
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-heading">{{ t('course.description') }}</h3>
                <p class="mt-3 leading-relaxed text-body">{{ course.description }}</p>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-heading">{{ t('course.requirements') }}</h3>
                <ul class="mt-3 space-y-2">
                  <li v-for="(r, i) in course.requirements" :key="i" class="flex items-start gap-2.5 text-sm text-body">
                    <IconBase name="chevron-right" :size="16" class="mt-0.5 shrink-0 text-muted" />
                    {{ r }}
                  </li>
                </ul>
              </div>
            </div>

            <!-- Curriculum -->
            <div v-else-if="tab === 1">
              <p class="mb-4 text-sm text-muted">
                {{ t('course.curriculumSummary', { modules: course.modules.length, lessons, hours: formatHours(course.hours, locale) }) }}
              </p>
              <CurriculumAccordion :course="course" :enrolled="enrolled" />
            </div>

            <!-- Instructor -->
            <div v-else-if="tab === 2 && instructor" class="flex flex-col gap-5 sm:flex-row">
              <img :src="instructor.avatar" :alt="instructor.name" class="h-24 w-24 rounded-2xl object-cover" />
              <div>
                <h3 class="text-lg font-semibold text-heading">{{ instructor.name }}</h3>
                <p class="text-sm text-brand-600">{{ t(`instructors.${instructor.key}.headline`) }}</p>
                <div class="mt-3 flex flex-wrap gap-4 text-sm text-muted">
                  <span class="flex items-center gap-1.5"><IconBase name="star" :size="15" class="text-warning-400" /> {{ instructor.rating }}</span>
                  <span class="flex items-center gap-1.5"><IconBase name="users" :size="15" /> {{ formatCompact(instructor.students, locale) }} {{ t('common.students') }}</span>
                  <span class="flex items-center gap-1.5"><IconBase name="package" :size="15" /> {{ t('instructors.coursesCount', { count: instructor.courses }) }}</span>
                </div>
                <p class="mt-4 leading-relaxed text-body">{{ t(`instructors.${instructor.key}.bio`) }}</p>
              </div>
            </div>

            <!-- Reviews -->
            <div v-else-if="tab === 3">
              <div class="flex flex-col items-center gap-2 rounded-2xl border border-themed bg-gray-50 p-6 text-center dark:bg-gray-900/40 sm:flex-row sm:gap-6 sm:text-left">
                <div>
                  <p class="text-4xl font-bold text-heading">{{ course.rating.toFixed(1) }}</p>
                  <RatingStars :rating="course.rating" :size="18" />
                  <p class="mt-1 text-xs text-muted">{{ t('course.basedOn', { count: course.reviewsCount }) }}</p>
                </div>
              </div>
              <ul class="mt-6 space-y-5">
                <li v-for="(r, i) in course.reviews" :key="i" class="border-b border-themed pb-5 last:border-0">
                  <div class="flex items-center justify-between">
                    <p class="text-sm font-semibold text-heading">{{ r.author }}</p>
                    <span class="text-xs text-muted">{{ formatDate(r.date, locale) }}</span>
                  </div>
                  <RatingStars :rating="r.rating" :size="14" class-name="mt-1" />
                  <p class="mt-2 text-sm text-body">{{ r.comment }}</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- sticky purchase card -->
      <aside class="lg:-mt-44">
        <div class="surface-card overflow-hidden rounded-2xl border shadow-theme-lg lg:sticky lg:top-24">
          <div class="relative aspect-video bg-gray-100 dark:bg-gray-800">
            <img :src="courseCover(course.slug)" :alt="course.title" class="h-full w-full object-cover" />
            <span class="absolute inset-0 flex items-center justify-center bg-gray-900/30">
              <span class="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="ml-0.5"><polygon points="6 4 20 12 6 20 6 4" /></svg>
              </span>
            </span>
          </div>
          <div class="p-5">
            <PriceTag :price="course.price" :price-old="course.priceOld" size="lg" show-badge />

            <button
              v-if="enrolled"
              type="button"
              class="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-success-500 text-sm font-semibold text-white transition hover:bg-success-600"
              @click="goToCourse"
            >
              <IconBase name="check" :size="18" /> {{ t('course.continueCourse') }}
            </button>
            <button
              v-else
              type="button"
              class="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600"
              @click="handleEnroll"
            >
              <IconBase name="rocket" :size="18" /> {{ course.price === 0 ? t('course.enrollFree') : t('course.enroll') }}
            </button>

            <p v-if="!isAuth && !enrolled" class="mt-2 text-center text-xs text-muted">{{ t('course.loginToEnroll') }}</p>

            <div class="mt-6 space-y-3">
              <p class="text-sm font-semibold text-heading">{{ t('course.includes') }}</p>
              <div v-for="it in includes" :key="it.text" class="flex items-center gap-2.5 text-sm text-body">
                <IconBase :name="it.icon" :size="16" class="text-muted" /> {{ it.text }}
              </div>
              <p class="pt-2 text-xs text-muted">{{ t('course.lastUpdated', { date: formatDate(course.updatedAt, locale) }) }}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <!-- related -->
    <section v-if="related.length > 0" class="bg-gray-50 dark:bg-gray-900/40">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader :title="t('course.related')" />
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <CourseCard v-for="c in related" :key="c.id" :course="c" />
        </div>
        <div class="mt-6 text-center">
          <RouterLink to="/cursos" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }} →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { getCourse, courses, courseCover, totalLessons, flatLessons } from '@/data/courses'
import { getInstructor } from '@/data/categories'
import { formatHours, formatDate, formatCompact } from '@/lib/format'
import { useAuthStore } from '@/stores/auth'
import { useEnrollmentStore } from '@/stores/enrollment'
import { useUiStore } from '@/stores/ui'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import RatingStars from '@/components/ui/RatingStars.vue'
import LevelPill from '@/components/ui/LevelPill.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import CurriculumAccordion from '@/components/course/CurriculumAccordion.vue'
import CourseCard from '@/components/course/CourseCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const enrollmentStore = useEnrollmentStore()
const ui = useUiStore()

const slug = computed(() => (route.params.slug as string) ?? '')
const course = computed(() => getCourse(slug.value))
usePageTitle(() => course.value?.title)

const tab = ref(0)
const isAuth = computed(() => authStore.isAuthenticated)
const enrolled = computed(() => (course.value ? enrollmentStore.isEnrolled(course.value.slug) : false))

const instructor = computed(() => (course.value ? getInstructor(course.value.instructorId) : undefined))
const lessons = computed(() => (course.value ? totalLessons(course.value) : 0))
const related = computed(() =>
  course.value
    ? courses.filter((c) => c.category === course.value!.category && c.id !== course.value!.id).slice(0, 4)
    : []
)
const firstLesson = computed(() => (course.value ? flatLessons(course.value)[0] : undefined))

const tabsMeta = computed(() => [
  { label: t('course.tabs.overview'), icon: 'info' },
  { label: t('course.tabs.curriculum'), icon: 'list' },
  { label: t('course.tabs.instructor'), icon: 'user' },
  { label: t('course.tabs.reviews'), icon: 'star' },
])

const includes = computed(() =>
  course.value
    ? [
        { icon: 'clock', text: t('course.totalHours', { hours: formatHours(course.value.hours, locale.value) }) },
        { icon: 'list', text: t('course.lessonsCount', { count: lessons.value }) },
        { icon: 'download', text: t('course.downloadable') },
        { icon: 'globe', text: t('course.lifetimeAccess') },
        { icon: 'shield-check', text: t('course.certificate') },
      ]
    : []
)

function handleEnroll() {
  if (!course.value) return
  if (!isAuth.value) {
    router.push(`/login?redirect=${encodeURIComponent(`/curso/${course.value.slug}`)}`)
    return
  }
  enrollmentStore.enroll(course.value.slug)
  ui.notifySuccess(t('course.enrolledToast'))
}

function goToCourse() {
  if (!course.value) return
  const last = enrollmentStore.getEnrollment(course.value.slug)?.lastLessonId ?? firstLesson.value?.id
  if (last) router.push(`/app/curso/${course.value.slug}/aula/${last}`)
}
</script>
