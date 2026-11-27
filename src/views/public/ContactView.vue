<template>
  <div class="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
    <div class="mb-10 text-center">
      <h1 class="text-3xl font-bold text-heading">{{ t('contact.title') }}</h1>
      <p class="mt-2 text-muted">{{ t('contact.subtitle') }}</p>
    </div>

    <div class="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div class="surface-card rounded-2xl border p-6 md:p-8">
        <form class="space-y-5" @submit.prevent="onSubmit">
          <div class="grid gap-5 sm:grid-cols-2">
            <FormField name="name" :label="t('contact.name')" />
            <FormField name="email" type="email" :label="t('contact.email')" />
          </div>
          <FormField name="subject" :label="t('contact.subject')" />
          <FormField name="message" as="textarea" :label="t('contact.message')" :rows="5" />
          <button
            type="submit"
            :disabled="isSubmitting"
            class="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
          >
            <IconBase name="mail" :size="16" />
            {{ isSubmitting ? t('contact.sending') : t('contact.send') }}
          </button>
        </form>
      </div>

      <aside class="surface-card h-fit rounded-2xl border p-6">
        <h2 class="text-base font-semibold text-heading">{{ t('contact.infoTitle') }}</h2>
        <ul class="mt-5 space-y-5">
          <li v-for="it in info" :key="it.labelKey" class="flex items-start gap-3">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <IconBase :name="it.icon" :size="18" />
            </span>
            <div>
              <p class="text-xs text-muted">{{ t(it.labelKey) }}</p>
              <p class="text-sm font-medium text-heading">{{ it.value }}</p>
            </div>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useUiStore } from '@/stores/ui'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(() => t('contact.title'))
const ui = useUiStore()

const info = [
  { icon: 'mail', labelKey: 'contact.emailLabel', value: 'contato@eduwave.com' },
  { icon: 'phone', labelKey: 'contact.phoneLabel', value: '+55 (11) 4000-0000' },
  { icon: 'map-pin', labelKey: 'contact.addressLabel', value: 'Av. Paulista, 1000 — São Paulo, SP' },
]

const schema = toTypedSchema(
  yup.object({
    name: yup.string().required(t('contact.name')),
    email: yup.string().email().required(t('contact.email')),
    subject: yup.string().required(t('contact.subject')),
    message: yup.string().min(10).required(t('contact.message')),
  })
)

const isSubmitting = ref(false)
const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { name: '', email: '', subject: '', message: '' },
})

const onSubmit = handleSubmit(() => {
  isSubmitting.value = true
  setTimeout(() => {
    ui.notifySuccess(t('contact.success'))
    resetForm()
    isSubmitting.value = false
  }, 500)
})
</script>
