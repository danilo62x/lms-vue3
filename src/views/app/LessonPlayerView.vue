<template>
  <EmptyState v-if="!course || !lesson" icon="search" :title="t('quiz.notFound')">
    <template #action>
      <RouterLink to="/app/meus-cursos" class="text-sm font-medium text-brand-600">{{ t('player.backToCourse') }}</RouterLink>
    </template>
  </EmptyState>

  <div v-else class="grid gap-6 lg:grid-cols-[1fr_360px]">
    <!-- Main -->
    <div class="min-w-0">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm text-muted">{{ t('player.lessonOf', { current: index + 1, total: lessons.length }) }}</p>
        <button
          type="button"
          class="flex h-9 items-center gap-2 rounded-lg border border-themed px-3 text-sm font-medium text-body lg:hidden"
          @click="sidebarOpen = true"
        >
          <IconBase name="list" :size="16" /> {{ t('player.curriculum') }}
        </button>
      </div>

      <VideoPlayer :course-slug="course.slug" :title="lesson.title" :is-video="lesson.type !== 'text'" />

      <div class="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="text-xl font-bold text-heading">{{ lesson.title }}</h1>
        <button
          type="button"
          class="flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition"
          :class="done ? 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' : 'bg-brand-500 text-white hover:bg-brand-600'"
          @click="toggleComplete"
        >
          <IconBase name="check" :size="16" /> {{ done ? t('player.completed') : t('player.markComplete') }}
        </button>
      </div>

      <div class="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          :disabled="!prev"
          class="flex h-10 items-center gap-2 rounded-lg border border-themed px-4 text-sm font-medium text-body transition hover:text-heading disabled:opacity-40"
          @click="prev && goTo(prev.id)"
        >
          <IconBase name="chevron-left" :size="16" /> {{ t('player.previous') }}
        </button>
        <button
          type="button"
          :disabled="!next"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-40"
          @click="next && goTo(next.id)"
        >
          {{ t('player.next') }} <IconBase name="chevron-right" :size="16" />
        </button>
      </div>

      <div class="surface-card mt-6 rounded-2xl border p-5">
        <div class="flex gap-1 overflow-x-auto border-b border-themed no-scrollbar" role="tablist">
          <button
            v-for="(tb, i) in tabsMeta"
            :key="tb.label"
            type="button"
            role="tab"
            :aria-selected="tab === i"
            class="-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition"
            :class="tab === i ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-muted hover:border-gray-300 hover:text-body dark:hover:border-gray-700'"
            @click="tab = i"
          >
            <IconBase v-if="tb.icon" :name="tb.icon" :size="16" />
            {{ tb.label }}
          </button>
        </div>
        <div class="pt-5 text-sm text-body" role="tabpanel">
          <!-- Content -->
          <div v-if="tab === 0" class="space-y-3 text-body">
            <h3 class="text-lg font-semibold text-heading">{{ lesson.title }}</h3>
            <p class="leading-relaxed">{{ course.description }}</p>
            <RouterLink
              v-if="lesson.type === 'quiz' && lesson.quizId"
              :to="`/app/quiz/${lesson.quizId}`"
              class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
            >
              <IconBase name="help" :size="16" /> {{ t('player.startQuiz') }}
            </RouterLink>
          </div>

          <!-- Notes -->
          <div v-else-if="tab === 1">
            <textarea
              v-model="notes"
              :rows="6"
              :placeholder="t('player.notesPlaceholder')"
              class="w-full rounded-lg border border-themed bg-transparent p-3.5 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            />
            <button
              type="button"
              class="mt-3 flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
              @click="ui.notifySuccess(t('player.notesSaved'))"
            >
              <IconBase name="check" :size="16" /> {{ t('player.saveNotes') }}
            </button>
          </div>

          <!-- Resources -->
          <ul v-else-if="tab === 2" class="space-y-2">
            <li v-for="r in ['resourceSlides', 'resourceCode', 'resourceCheatsheet']" :key="r">
              <a href="#" class="flex items-center gap-3 rounded-lg border border-themed p-3 text-sm text-body transition hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <IconBase name="download" :size="18" class="text-brand-500" />
                {{ t(`player.${r}`) }}
              </a>
            </li>
          </ul>

          <!-- Comments -->
          <div v-else-if="tab === 3">
            <textarea
              :rows="3"
              :placeholder="t('player.commentPlaceholder')"
              class="w-full rounded-lg border border-themed bg-transparent p-3.5 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            />
            <button type="button" class="mt-3 flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="mail" :size="16" /> {{ t('player.postComment') }}
            </button>
            <ul class="mt-6 space-y-4">
              <li v-for="(c, i) in comments" :key="i" class="flex gap-3">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">
                  {{ c.name[0] }}
                </span>
                <div>
                  <p class="text-sm font-medium text-heading">{{ c.name }} <span class="ml-1 text-xs font-normal text-muted">{{ c.time }}</span></p>
                  <p class="text-sm text-body">{{ c.text }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop sidebar -->
    <div class="hidden lg:block">
      <component :is="sidebar" />
    </div>

    <!-- Mobile sidebar drawer -->
    <div v-if="sidebarOpen" class="fixed inset-0 z-[70] lg:hidden">
      <div class="absolute inset-0 bg-gray-900/50" @click="sidebarOpen = false" />
      <div class="absolute inset-y-0 right-0 w-96 max-w-[90%] bg-white p-3 dark:bg-gray-dark">
        <button type="button" class="mb-2 ml-auto flex text-muted" @click="sidebarOpen = false">
          <IconBase name="x" :size="22" />
        </button>
        <component :is="sidebar" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, h } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { getCourse, flatLessons, totalLessons } from '@/data/courses'
import { useEnrollmentStore } from '@/stores/enrollment'
import { useUiStore } from '@/stores/ui'
import VideoPlayer from '@/components/learn/VideoPlayer.vue'
import CurriculumAccordion from '@/components/course/CurriculumAccordion.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const enrollmentStore = useEnrollmentStore()
const ui = useUiStore()

const tab = ref(0)
const notes = ref('')
const sidebarOpen = ref(false)

const slug = computed(() => (route.params.slug as string) ?? '')
const id = computed(() => (route.params.id as string) ?? '')
const course = computed(() => getCourse(slug.value))

const lessons = computed(() => (course.value ? flatLessons(course.value) : []))
const index = computed(() => lessons.value.findIndex((l) => l.id === id.value))
const lesson = computed(() => lessons.value[index.value])

usePageTitle(() => (lesson.value ? lesson.value.title : course.value?.title))

const comments = [
  { name: 'Lucas P.', text: 'Excelente explicação! Ficou bem claro.', time: 'Há 2 dias' },
  { name: 'Marina S.', text: 'Tive uma dúvida no minuto 5, alguém pode ajudar?', time: 'Há 1 semana' },
]

const tabsMeta = computed(() => [
  { label: t('player.tabs.content'), icon: 'list' },
  { label: t('player.tabs.notes'), icon: 'edit' },
  { label: t('player.tabs.resources'), icon: 'download' },
  { label: t('player.tabs.comments'), icon: 'mail' },
])

const done = computed(() => (course.value && lesson.value ? enrollmentStore.isLessonComplete(course.value.slug, lesson.value.id) : false))
const completed = computed(() => new Set(course.value ? enrollmentStore.getEnrollment(course.value.slug)?.completedLessons ?? [] : []))
const prev = computed(() => lessons.value[index.value - 1])
const next = computed(() => lessons.value[index.value + 1])
const progress = computed(() =>
  course.value ? Math.round((enrollmentStore.completedCount(course.value.slug) / totalLessons(course.value)) * 100) : 0
)

// Ensure enrollment + track last viewed lesson when route changes
watch(
  [course, lesson],
  () => {
    if (!course.value) return
    if (!enrollmentStore.isEnrolled(course.value.slug)) enrollmentStore.enroll(course.value.slug)
    if (lesson.value) enrollmentStore.setLastLesson(course.value.slug, lesson.value.id)
    tab.value = 0
  },
  { immediate: true }
)

function goTo(lessonId: string) {
  if (!course.value) return
  router.push(`/app/curso/${course.value.slug}/aula/${lessonId}`)
  sidebarOpen.value = false
}

function toggleComplete() {
  if (!course.value || !lesson.value) return
  enrollmentStore.markLessonComplete(course.value.slug, lesson.value.id, !done.value)
  if (!done.value) ui.notifySuccess(t('player.markedComplete'))
}

const sidebar = computed(() => () => {
  if (!course.value || !lesson.value) return null
  const c = course.value
  const l = lesson.value
  return h('div', { class: 'surface-card flex h-full flex-col rounded-2xl border' }, [
    h('div', { class: 'border-b border-themed p-4' }, [
      h(
        RouterLink,
        { to: `/curso/${c.slug}`, class: 'flex items-center gap-2 text-sm font-medium text-muted hover:text-brand-600' },
        () => [h(IconBase, { name: 'arrow-left', size: 16 }), ` ${t('player.backToCourse')}`]
      ),
      h('h2', { class: 'mt-3 font-semibold text-heading' }, c.title),
      h('div', { class: 'mt-3' }, [
        h(ProgressBar, {
          value: progress.value,
          size: 'sm',
          showLabel: true,
          label: t('myCourses.lessonsDone', { done: enrollmentStore.completedCount(c.slug), total: totalLessons(c) }),
        }),
      ]),
    ]),
    h('div', { class: 'flex-1 overflow-y-auto p-3' }, [
      h(CurriculumAccordion, {
        course: c,
        enrolled: true,
        completed: completed.value,
        activeLessonId: l.id,
        onLessonClick: (clicked: { id: string }) => goTo(clicked.id),
      }),
    ]),
  ])
})
</script>
