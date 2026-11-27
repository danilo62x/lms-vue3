<template>
  <div class="space-y-3">
    <div
      v-for="(module, mi) in course.modules"
      :key="module.id"
      class="surface-card overflow-hidden rounded-xl border"
    >
      <button
        type="button"
        class="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800/50"
        @click="toggle(module.id)"
      >
        <div class="flex items-center gap-3">
          <IconBase
            name="chevron-down"
            :size="18"
            :class="`text-muted transition ${open[module.id] ? '' : '-rotate-90'}`"
          />
          <div>
            <p class="text-sm font-semibold text-heading">{{ mi + 1 }}. {{ module.title }}</p>
            <p class="text-xs text-muted">
              {{ module.lessons.length }} {{ t('common.lessons') }} • {{ formatDuration(moduleMinutes(module)) }}
            </p>
          </div>
        </div>
      </button>
      <ul v-if="open[module.id]" class="divide-y divide-themed border-t border-themed">
        <li v-for="lesson in module.lessons" :key="lesson.id">
          <button
            type="button"
            :disabled="!isClickable(lesson)"
            class="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition"
            :class="
              activeLessonId === lesson.id
                ? 'bg-brand-50 dark:bg-brand-500/10'
                : isClickable(lesson)
                  ? 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  : 'cursor-default'
            "
            @click="isClickable(lesson) && emit('lessonClick', lesson)"
          >
            <span
              class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
              :class="
                completed?.has(lesson.id)
                  ? 'bg-success-500 text-white'
                  : 'bg-gray-100 text-muted dark:bg-gray-800'
              "
            >
              <IconBase
                :name="completed?.has(lesson.id) ? 'check' : TYPE_ICON[lesson.type]"
                :size="13"
                :stroke-width="2.2"
              />
            </span>
            <span
              class="flex-1"
              :class="activeLessonId === lesson.id ? 'font-medium text-brand-600 dark:text-brand-400' : 'text-body'"
            >
              {{ lesson.title }}
            </span>
            <span
              v-if="lesson.preview && !enrolled"
              class="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
            >
              {{ t('course.preview') }}
            </span>
            <span class="text-xs text-muted">{{ formatDuration(lesson.duration) }}</span>
            <IconBase v-if="!isUnlocked(lesson)" name="lock" :size="14" class="text-gray-400" />
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Course, Lesson, Module } from '@/data/types'
import { formatDuration } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{
  course: Course
  /** if enrolled, all lessons are unlocked */
  enrolled?: boolean
  /** set of completed lesson ids (app view) */
  completed?: Set<string>
  /** highlight the currently active lesson */
  activeLessonId?: string
}>()

const emit = defineEmits<{ (e: 'lessonClick', lesson: Lesson): void }>()

const { t } = useI18n()

const TYPE_ICON: Record<string, string> = { video: 'eye', text: 'type', quiz: 'help' }

const open = ref<Record<string, boolean>>(
  Object.fromEntries(props.course.modules.map((m, i) => [m.id, i === 0]))
)

function toggle(id: string) {
  open.value[id] = !open.value[id]
}

function moduleMinutes(module: Module): number {
  return module.lessons.reduce((s, l) => s + l.duration, 0)
}

function isUnlocked(lesson: Lesson): boolean {
  return Boolean(props.enrolled || lesson.preview)
}

function isClickable(lesson: Lesson): boolean {
  return isUnlocked(lesson)
}
</script>
