<template>
  <div>
    <PageHeader :title="t('certificates.title')" :subtitle="t('certificates.subtitle')" />

    <EmptyState v-if="completed.length === 0" icon="shield-check" :title="t('certificates.empty')" :description="t('certificates.emptyDesc')">
      <template #action>
        <RouterLink to="/app/meus-cursos" class="inline-flex h-10 items-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('appNav.myCourses') }}
        </RouterLink>
      </template>
    </EmptyState>

    <div v-else class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="{ course, enrolledAt } in completed" :key="course.id" class="surface-card overflow-hidden rounded-2xl border">
        <div class="relative flex h-32 items-center justify-center bg-gradient-to-br from-brand-500 to-brand-700 text-white">
          <IconBase name="shield-check" :size="48" class="opacity-90" />
          <span class="absolute right-3 top-3 rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium backdrop-blur">
            {{ t('common.featured') }}
          </span>
        </div>
        <div class="p-4">
          <h3 class="line-clamp-2 font-semibold text-heading">{{ course.title }}</h3>
          <p class="mt-1 text-xs text-muted">{{ t('certificates.completedOn', { date: formatDate(enrolledAt, locale) }) }}</p>
          <div class="mt-4 flex gap-2">
            <button
              type="button"
              class="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-500 text-xs font-medium text-white hover:bg-brand-600"
              @click="viewSlug = course.slug"
            >
              <IconBase name="eye" :size="14" /> {{ t('certificates.view') }}
            </button>
            <button
              type="button"
              class="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-themed px-3 text-xs font-medium text-body hover:text-heading"
              @click="ui.notify(t('certificates.downloadToast'), 'info')"
            >
              <IconBase name="download" :size="14" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <ModalBase :model-value="!!viewCourse" size="xl" @update:model-value="viewSlug = null">
      <div v-if="viewCourse" class="rounded-xl border-4 border-double border-brand-200 bg-white p-8 text-center dark:border-brand-500/30 dark:bg-gray-dark">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white">
          <IconBase name="shield-check" :size="28" />
        </span>
        <p class="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{{ t('brand') }}</p>
        <h2 class="mt-3 text-2xl font-bold text-heading">{{ t('certificates.certTitle') }}</h2>
        <p class="mt-6 text-sm text-muted">{{ t('certificates.certIntro') }}</p>
        <p class="mt-1 text-xl font-bold text-heading">{{ auth.user?.name }}</p>
        <p class="mt-4 text-sm text-muted">{{ t('certificates.certCompleted') }}</p>
        <p class="mt-1 text-lg font-semibold text-brand-600">{{ viewCourse.title }}</p>
        <div class="mt-8 flex items-center justify-between border-t border-themed pt-5 text-xs text-muted">
          <span>{{ t('certificates.certIssued', { date: formatDate(new Date().toISOString(), locale) }) }}</span>
          <span>{{ getInstructor(viewCourse.instructorId)?.name }}</span>
          <span>{{ t('certificates.certId') }}: {{ certId(viewCourse.slug) }}</span>
        </div>
      </div>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useEnrollmentStore } from '@/stores/enrollment'
import { useUiStore } from '@/stores/ui'
import { getCourse } from '@/data/courses'
import { getInstructor } from '@/data/categories'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
usePageTitle(() => t('certificates.title'))
const auth = useAuthStore()
const enrollmentStore = useEnrollmentStore()
const ui = useUiStore()

const viewSlug = ref<string | null>(null)

const completed = computed(() =>
  enrollmentStore.enrollments
    .filter((e) => enrollmentStore.courseProgress(e.courseSlug) === 100)
    .map((e) => ({ course: getCourse(e.courseSlug), enrolledAt: e.enrolledAt }))
    .filter((x): x is { course: NonNullable<typeof x.course>; enrolledAt: string } => Boolean(x.course))
)

const viewCourse = computed(() => (viewSlug.value ? getCourse(viewSlug.value) : null))

function certId(slug: string) {
  return `EW-${slug.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)}-2026`
}
</script>
