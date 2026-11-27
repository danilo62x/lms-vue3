<template>
  <footer class="border-t border-themed bg-white dark:bg-gray-dark">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 gap-8 md:grid-cols-5">
        <div class="col-span-2">
          <div class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white shadow-theme-md">
              E
            </span>
            <span class="text-lg font-bold text-heading">{{ t('brand') }}</span>
          </div>
          <p class="mt-4 max-w-xs text-sm text-muted">{{ t('footer.tagline') }}</p>
          <div class="mt-5 flex gap-2">
            <a
              v-for="icon in SOCIAL"
              :key="icon"
              href="#"
              :aria-label="icon"
              class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-muted transition hover:bg-gray-50 hover:text-brand-600 dark:hover:bg-gray-800"
            >
              <IconBase :name="icon" :size="18" />
            </a>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-heading">{{ t('footer.explore') }}</h3>
          <ul class="mt-4 space-y-3">
            <li v-for="c in categories.slice(0, 5)" :key="c.slug">
              <RouterLink :to="`/categoria/${c.slug}`" class="text-sm text-muted transition hover:text-brand-600">
                {{ t(`categories.${c.key}.name`) }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-heading">{{ t('footer.company') }}</h3>
          <ul class="mt-4 space-y-3">
            <li v-for="key in COMPANY_LINKS" :key="key">
              <RouterLink v-if="key === 'common.about'" to="/sobre" class="text-sm text-muted transition hover:text-brand-600">
                {{ t(key) }}
              </RouterLink>
              <a v-else href="#" class="text-sm text-muted transition hover:text-brand-600">{{ t(key) }}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-heading">{{ t('footer.support') }}</h3>
          <ul class="mt-4 space-y-3">
            <li v-for="key in SUPPORT_LINKS" :key="key">
              <a href="#" class="text-sm text-muted transition hover:text-brand-600">{{ t(key) }}</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- newsletter -->
      <div class="mt-12 grid gap-4 rounded-2xl border border-themed bg-gray-50 p-6 dark:bg-gray-900/40 md:grid-cols-2 md:items-center">
        <div>
          <h3 class="text-base font-semibold text-heading">{{ t('home.newsletterTitle') }}</h3>
          <p class="mt-1 text-sm text-muted">{{ t('home.newsletterDesc') }}</p>
        </div>
        <form class="flex gap-2" @submit.prevent="subscribe">
          <input
            v-model="email"
            type="email"
            :placeholder="t('home.newsletterPlaceholder')"
            class="h-11 flex-1 rounded-lg border border-themed bg-white px-4 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
          />
          <button type="submit" class="h-11 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
            {{ t('home.newsletterCta') }}
          </button>
        </form>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-themed pt-6 sm:flex-row">
        <p class="text-sm text-muted">© {{ year }} {{ t('brand') }}. {{ t('footer.rights') }}</p>
        <a href="#" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('footer.becomeInstructor') }} →</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { categories } from '@/data/categories'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const ui = useUiStore()

const COMPANY_LINKS = ['common.about', 'footer.careers', 'footer.press', 'footer.blog']
const SUPPORT_LINKS = ['footer.help', 'footer.faq', 'footer.terms', 'footer.privacy']
const SOCIAL = ['globe', 'mail', 'users', 'star']

const email = ref('')
const year = new Date().getFullYear()

function subscribe() {
  if (!email.value.trim()) return
  ui.notifySuccess(t('home.newsletterSuccess'))
  email.value = ''
}
</script>
