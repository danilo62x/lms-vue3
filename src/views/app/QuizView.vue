<template>
  <EmptyState v-if="!quiz" icon="help" :title="t('quiz.notFound')">
    <template #action>
      <RouterLink to="/app/meus-cursos" class="text-sm font-medium text-brand-600">{{ t('quiz.backToCourse') }}</RouterLink>
    </template>
  </EmptyState>

  <!-- Result view -->
  <div v-else-if="submitted" class="mx-auto max-w-2xl">
    <div class="surface-card rounded-2xl border p-8 text-center">
      <span
        class="mx-auto flex h-20 w-20 items-center justify-center rounded-full"
        :class="passed ? 'bg-success-50 text-success-600 dark:bg-success-500/15' : 'bg-warning-50 text-warning-600 dark:bg-warning-500/15'"
      >
        <IconBase :name="passed ? 'shield-check' : 'refresh'" :size="40" />
      </span>
      <h1 class="mt-5 text-2xl font-bold text-heading">{{ t('quiz.resultTitle') }}</h1>
      <p class="mt-1 text-sm text-muted">{{ passed ? t('quiz.passed') : t('quiz.failed') }}</p>
      <p class="mt-6 text-5xl font-bold" :class="passed ? 'text-success-600' : 'text-warning-600'">{{ result.score }}%</p>
      <p class="mt-2 text-sm text-muted">{{ t('quiz.correctCount', { correct: result.correct, total }) }}</p>

      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" class="flex h-10 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body hover:text-heading" @click="retry">
          <IconBase name="refresh" :size="16" /> {{ t('quiz.retry') }}
        </button>
        <RouterLink
          v-if="course"
          :to="`/app/curso/${course.slug}/aula/${course.modules[0].lessons[0].id}`"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
        >
          {{ t('quiz.backToCourse') }}
        </RouterLink>
      </div>
    </div>

    <!-- Review -->
    <div class="mt-6 space-y-4">
      <h2 class="text-lg font-semibold text-heading">{{ t('quiz.review') }}</h2>
      <div v-for="(q, qi) in quiz.questions" :key="q.id" class="surface-card rounded-2xl border p-5">
        <div class="flex items-start gap-2">
          <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" :class="answers[q.id] === q.answer ? 'bg-success-500' : 'bg-error-500'">
            <IconBase :name="answers[q.id] === q.answer ? 'check' : 'x'" :size="13" :stroke-width="2.4" />
          </span>
          <p class="font-medium text-heading">{{ qi + 1 }}. {{ q.prompt }}</p>
        </div>
        <ul class="mt-3 space-y-2 pl-8">
          <li
            v-for="o in q.options"
            :key="o.id"
            class="rounded-lg border px-3 py-2 text-sm"
            :class="
              o.id === q.answer
                ? 'border-success-300 bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-500'
                : o.id === answers[q.id]
                  ? 'border-error-300 bg-error-50 text-error-600 dark:bg-error-500/10'
                  : 'border-themed text-body'
            "
          >
            {{ o.text }}
            <span v-if="o.id === q.answer" class="ml-2 text-xs font-semibold">({{ t('quiz.correctAnswer') }})</span>
            <span v-else-if="o.id === answers[q.id]" class="ml-2 text-xs font-semibold">({{ t('quiz.yourAnswer') }})</span>
          </li>
        </ul>
        <p v-if="q.explanation" class="mt-3 pl-8 text-xs text-muted">{{ q.explanation }}</p>
      </div>
    </div>
  </div>

  <!-- Question view -->
  <div v-else class="mx-auto max-w-2xl">
    <div class="mb-5">
      <div class="flex items-center justify-between">
        <h1 class="text-lg font-bold text-heading">{{ quiz.title }}</h1>
        <span class="text-sm text-muted">{{ t('quiz.question', { current: current + 1, total }) }}</span>
      </div>
      <div class="mt-3">
        <ProgressBar :value="Math.round(((current + 1) / total) * 100)" size="sm" />
      </div>
    </div>

    <div class="surface-card rounded-2xl border p-6">
      <p class="text-lg font-semibold text-heading">{{ question.prompt }}</p>
      <ul class="mt-5 space-y-3">
        <li v-for="o in question.options" :key="o.id">
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition"
            :class="selected === o.id ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-themed hover:border-brand-300'"
            @click="select(o.id)"
          >
            <span
              class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold"
              :class="selected === o.id ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-muted'"
            >
              {{ o.id.toUpperCase() }}
            </span>
            <span :class="selected === o.id ? 'font-medium text-heading' : 'text-body'">{{ o.text }}</span>
          </button>
        </li>
      </ul>
    </div>

    <div class="mt-5 flex items-center justify-between">
      <button
        type="button"
        :disabled="current === 0"
        class="flex h-10 items-center gap-2 rounded-lg border border-themed px-4 text-sm font-medium text-body hover:text-heading disabled:opacity-40"
        @click="current--"
      >
        <IconBase name="chevron-left" :size="16" /> {{ t('quiz.previous') }}
      </button>
      <button
        v-if="isLast"
        type="button"
        :disabled="!selected"
        class="flex h-10 items-center gap-2 rounded-lg bg-success-500 px-5 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-40"
        @click="finish"
      >
        <IconBase name="check" :size="16" /> {{ t('quiz.finish') }}
      </button>
      <button
        v-else
        type="button"
        :disabled="!selected"
        class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-40"
        @click="current++"
      >
        {{ t('quiz.next') }} <IconBase name="chevron-right" :size="16" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { getQuiz, getCourse } from '@/data/courses'
import { useEnrollmentStore } from '@/stores/enrollment'
import EmptyState from '@/components/ui/EmptyState.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const route = useRoute()
const enrollmentStore = useEnrollmentStore()

const id = computed(() => (route.params.id as string) ?? '')
const quiz = computed(() => getQuiz(id.value))
const course = computed(() => (quiz.value ? getCourse(quiz.value.courseSlug) : undefined))
usePageTitle(() => quiz.value?.title)

const current = ref(0)
const answers = ref<Record<string, string>>({})
const submitted = ref(false)

const result = computed(() => {
  if (!quiz.value) return { correct: 0, score: 0 }
  const correct = quiz.value.questions.filter((q) => answers.value[q.id] === q.answer).length
  return { correct, score: Math.round((correct / quiz.value.questions.length) * 100) }
})

const total = computed(() => quiz.value?.questions.length ?? 0)
const question = computed(() => quiz.value!.questions[current.value])
const selected = computed(() => answers.value[question.value?.id])
const isLast = computed(() => current.value === total.value - 1)
const passed = computed(() => quiz.value != null && result.value.score >= quiz.value.passScore)

function select(optionId: string) {
  answers.value = { ...answers.value, [question.value.id]: optionId }
}

function finish() {
  submitted.value = true
  if (course.value && quiz.value) enrollmentStore.setQuizScore(course.value.slug, quiz.value.id, result.value.score)
  window.scrollTo({ top: 0 })
}

function retry() {
  answers.value = {}
  current.value = 0
  submitted.value = false
}
</script>
