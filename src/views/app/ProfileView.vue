<template>
  <div>
    <PageHeader :title="t('profile.title')" :subtitle="t('profile.subtitle')" />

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
      <!-- Profile tab -->
      <div v-if="tab === 0" class="surface-card rounded-2xl border p-6">
        <h3 class="text-base font-semibold text-heading">{{ t('profile.personalInfo') }}</h3>
        <div class="mt-5 flex items-center gap-4">
          <Avatar :src="auth.user?.avatar" :name="auth.user?.name" size="xl" />
          <div>
            <p class="font-semibold text-heading">{{ auth.user?.name }}</p>
            <p class="text-sm text-muted">{{ auth.user?.email }}</p>
          </div>
        </div>
        <div class="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.name') }}</label>
            <input v-model="name" :class="inputClass" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.headline') }}</label>
            <input v-model="headline" :class="inputClass" />
          </div>
        </div>
        <div class="mt-5">
          <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.bio') }}</label>
          <textarea
            v-model="bio"
            :rows="4"
            :placeholder="t('profile.bioPlaceholder')"
            class="w-full rounded-lg border border-themed bg-transparent p-3.5 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          />
        </div>
        <button
          type="button"
          class="mt-5 flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
          @click="saveProfile"
        >
          <IconBase name="check" :size="16" /> {{ t('profile.saveProfile') }}
        </button>
      </div>

      <!-- Account tab -->
      <div v-else-if="tab === 1" class="space-y-5">
        <div class="surface-card rounded-2xl border p-6">
          <h3 class="text-base font-semibold text-heading">{{ t('profile.accountSettings') }}</h3>
          <div class="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.email') }}</label>
              <input :value="auth.user?.email ?? ''" readonly :class="`${inputClass} opacity-70`" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.language') }}</label>
              <select :value="locale" :class="inputClass" @change="changeLang(($event.target as HTMLSelectElement).value)">
                <option v-for="l in LANGUAGES" :key="l.code" :value="l.code">{{ l.label }}</option>
              </select>
            </div>
          </div>
          <div class="mt-5 flex items-center justify-between rounded-xl border border-themed p-4">
            <div>
              <p class="text-sm font-medium text-heading">{{ t('profile.theme') }}</p>
              <p class="text-xs text-muted">{{ t('profile.themeDesc') }}</p>
            </div>
            <SwitchToggle :model-value="ui.darkMode" @update:model-value="ui.setDarkMode($event)" />
          </div>
        </div>

        <div class="surface-card rounded-2xl border p-6">
          <h3 class="text-base font-semibold text-heading">{{ t('profile.changePassword') }}</h3>
          <div class="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.currentPassword') }}</label>
              <input type="password" placeholder="••••••••" :class="inputClass" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('profile.newPassword') }}</label>
              <input type="password" placeholder="••••••••" :class="inputClass" />
            </div>
          </div>
          <button
            type="button"
            class="mt-5 flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
            @click="ui.notifySuccess(t('profile.savedAccount'))"
          >
            {{ t('profile.updatePassword') }}
          </button>
        </div>
      </div>

      <!-- Notifications tab -->
      <div v-else-if="tab === 2" class="surface-card rounded-2xl border p-6">
        <h3 class="text-base font-semibold text-heading">{{ t('profile.notificationsTitle') }}</h3>
        <ul class="mt-5 divide-y divide-themed">
          <li v-for="it in notifItems" :key="it.key" class="flex items-center justify-between gap-4 py-4">
            <div>
              <p class="text-sm font-medium text-heading">{{ t(it.titleKey) }}</p>
              <p class="text-xs text-muted">{{ t(it.descKey) }}</p>
            </div>
            <SwitchToggle v-model="notifs[it.key]" />
          </li>
        </ul>
        <button
          type="button"
          class="mt-5 flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
          @click="ui.notifySuccess(t('profile.savedNotifications'))"
        >
          <IconBase name="check" :size="16" /> {{ t('common.save') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { LANGUAGES, setLanguage, type LanguageCode } from '@/i18n'
import PageHeader from '@/components/ui/PageHeader.vue'
import Avatar from '@/components/ui/Avatar.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
usePageTitle(() => t('profile.title'))
const auth = useAuthStore()
const ui = useUiStore()

const name = ref(auth.user?.name ?? '')
const headline = ref(auth.user?.headline ?? '')
const bio = ref(auth.user?.bio ?? '')
const tab = ref(0)
const notifs = reactive({ newCourses: true, promotions: false, progress: true, comments: true })

const inputClass =
  'h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body outline-none focus:border-brand-300 focus-ring'

const tabsMeta = [
  { label: t('profile.tabs.profile'), icon: 'user' },
  { label: t('profile.tabs.account'), icon: 'settings' },
  { label: t('profile.tabs.notifications'), icon: 'bell' },
]

const notifItems = [
  { key: 'newCourses', titleKey: 'profile.notifyNewCourses', descKey: 'profile.notifyNewCoursesDesc' },
  { key: 'promotions', titleKey: 'profile.notifyPromotions', descKey: 'profile.notifyPromotionsDesc' },
  { key: 'progress', titleKey: 'profile.notifyProgress', descKey: 'profile.notifyProgressDesc' },
  { key: 'comments', titleKey: 'profile.notifyComments', descKey: 'profile.notifyCommentsDesc' },
] as const

function saveProfile() {
  auth.updateProfile({ name: name.value, headline: headline.value, bio: bio.value })
  ui.notifySuccess(t('profile.savedProfile'))
}

function changeLang(code: string) {
  setLanguage(code as LanguageCode)
}
</script>
