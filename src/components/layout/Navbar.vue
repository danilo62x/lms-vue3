<template>
  <header class="surface-header sticky top-0 z-40 border-b border-themed">
    <div class="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center rounded-lg text-body lg:hidden"
        aria-label="Menu"
        @click="mobileOpen = !mobileOpen"
      >
        <IconBase :name="mobileOpen ? 'x' : 'menu'" :size="22" />
      </button>

      <RouterLink to="/" class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white shadow-theme-md">
          E
        </span>
        <span class="hidden text-lg font-bold text-heading sm:block">{{ t('brand') }}</span>
      </RouterLink>

      <!-- categories dropdown -->
      <div ref="catRef" class="relative hidden lg:block">
        <button
          type="button"
          class="flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-body transition hover:text-heading"
          @click="catOpen = !catOpen"
        >
          <IconBase name="grid" :size="16" />
          {{ t('common.categories') }}
          <IconBase name="chevron-down" :size="14" />
        </button>
        <div v-if="catOpen" class="surface-card absolute left-0 z-30 mt-2 w-64 rounded-xl border p-2 shadow-theme-lg">
          <RouterLink
            v-for="c in categories"
            :key="c.slug"
            :to="`/categoria/${c.slug}`"
            class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-body transition hover:bg-gray-50 hover:text-brand-600 dark:hover:bg-gray-800"
            @click="catOpen = false"
          >
            <IconBase :name="c.icon" :size="18" class="text-brand-500" />
            {{ t(`categories.${c.key}.name`) }}
          </RouterLink>
        </div>
      </div>

      <!-- search -->
      <form class="hidden flex-1 lg:block" @submit.prevent="submitSearch">
        <div class="relative mx-auto max-w-md">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <IconBase name="search" :size="18" />
          </span>
          <input
            v-model="query"
            type="search"
            :placeholder="t('common.searchPlaceholder')"
            class="h-11 w-full rounded-full border border-themed bg-gray-50 pl-11 pr-4 text-sm text-body placeholder:text-muted outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
          />
        </div>
      </form>

      <nav class="ml-auto hidden items-center gap-1 lg:flex">
        <RouterLink to="/cursos" class="rounded-lg px-3 py-2 text-sm font-medium transition" :class="navClass('/cursos')">
          {{ t('common.courses') }}
        </RouterLink>
        <RouterLink to="/sobre" class="rounded-lg px-3 py-2 text-sm font-medium transition" :class="navClass('/sobre')">
          {{ t('common.about') }}
        </RouterLink>
        <RouterLink to="/contato" class="rounded-lg px-3 py-2 text-sm font-medium transition" :class="navClass('/contato')">
          {{ t('common.contact') }}
        </RouterLink>
      </nav>

      <div class="ml-auto flex items-center gap-1 sm:gap-2 lg:ml-2">
        <button
          type="button"
          :aria-label="t('common.theme')"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          @click="ui.toggleDarkMode()"
        >
          <IconBase :name="ui.darkMode ? 'sun' : 'moon'" :size="18" />
        </button>
        <LanguageSwitcher />

        <RouterLink
          v-if="auth.isAuthenticated"
          to="/app"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
        >
          <IconBase name="dashboard" :size="16" />
          <span class="hidden sm:inline">{{ t('common.myCourses') }}</span>
        </RouterLink>
        <template v-else>
          <RouterLink
            to="/login"
            class="hidden h-10 items-center rounded-lg px-3 text-sm font-medium text-body transition hover:text-heading sm:flex"
          >
            {{ t('common.login') }}
          </RouterLink>
          <RouterLink
            to="/registro"
            class="flex h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            {{ t('common.register') }}
          </RouterLink>
        </template>
      </div>
    </div>

    <!-- mobile menu -->
    <div v-if="mobileOpen" class="surface-card border-t border-themed lg:hidden">
      <div class="space-y-4 px-4 py-4 sm:px-6">
        <form @submit.prevent="submitSearch">
          <div class="relative">
            <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="18" />
            </span>
            <input
              v-model="query"
              type="search"
              :placeholder="t('common.searchPlaceholder')"
              class="h-11 w-full rounded-full border border-themed bg-gray-50 pl-11 pr-4 text-sm text-body outline-none dark:bg-gray-900"
            />
          </div>
        </form>
        <nav class="flex flex-col gap-1">
          <RouterLink
            to="/cursos"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.courses') }}
          </RouterLink>
          <RouterLink
            v-for="c in categories"
            :key="c.slug"
            :to="`/categoria/${c.slug}`"
            class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            <IconBase :name="c.icon" :size="18" class="text-brand-500" />
            {{ t(`categories.${c.key}.name`) }}
          </RouterLink>
          <RouterLink
            to="/sobre"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.about') }}
          </RouterLink>
          <RouterLink
            to="/contato"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.contact') }}
          </RouterLink>
          <RouterLink
            v-if="!auth.isAuthenticated"
            to="/login"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.login') }}
          </RouterLink>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { categories } from '@/data/categories'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const ui = useUiStore()

const query = ref('')
const mobileOpen = ref(false)
const catOpen = ref(false)
const catRef = ref<HTMLElement | null>(null)

function navClass(path: string) {
  return route.path === path ? 'text-brand-600' : 'text-body hover:text-heading'
}

function submitSearch() {
  const q = query.value.trim()
  if (q) router.push(`/busca?q=${encodeURIComponent(q)}`)
  mobileOpen.value = false
}

function onClick(e: MouseEvent) {
  if (catRef.value && !catRef.value.contains(e.target as Node)) catOpen.value = false
}

onMounted(() => document.addEventListener('click', onClick))
onUnmounted(() => document.removeEventListener('click', onClick))
</script>
