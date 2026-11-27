<template>
  <!-- Text lesson placeholder -->
  <div v-if="!isVideo" class="surface-card rounded-2xl border p-6 md:p-10">
    <article class="prose-sm max-w-none">
      <h2 class="text-xl font-bold text-heading">{{ title }}</h2>
      <p class="mt-4 leading-relaxed text-body">{{ t('player.lessonContentText') }}</p>
      <p class="mt-4 leading-relaxed text-body">{{ t('player.lessonContentText') }}</p>
    </article>
  </div>

  <!-- Video placeholder -->
  <div v-else class="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
    <video ref="videoEl" class="h-full w-full" :poster="poster" :controls="started" preload="none" :src="SAMPLE_VIDEO" />
    <button
      v-if="!started"
      type="button"
      class="group absolute inset-0 flex flex-col items-center justify-center bg-gray-900/40 text-white transition hover:bg-gray-900/50"
      @click="play"
    >
      <span class="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur transition group-hover:scale-105">
        <span class="flex h-16 w-16 items-center justify-center rounded-full bg-brand-500">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" class="ml-1">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        </span>
      </span>
      <span class="mt-4 max-w-sm px-4 text-center text-sm font-medium">{{ title }}</span>
      <span class="mt-1 flex items-center gap-1 text-xs text-white/70">
        <IconBase name="info" :size="13" /> {{ t('player.videoNote') }}
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { courseCover, SAMPLE_VIDEO } from '@/data/courses'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    courseSlug: string
    title: string
    isVideo?: boolean
  }>(),
  { isVideo: true }
)

const { t } = useI18n()
const videoEl = ref<HTMLVideoElement | null>(null)
const started = ref(false)

const poster = computed(() => courseCover(props.courseSlug, 1280, 720))

function play() {
  started.value = true
  setTimeout(() => videoEl.value?.play().catch(() => {}), 0)
}
</script>
