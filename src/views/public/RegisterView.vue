<template>
  <AuthShell :title="t('auth.registerTitle')" :subtitle="t('auth.registerSubtitle')">
    <form class="space-y-5" @submit.prevent="onSubmit">
      <FormField name="name" :label="t('auth.name')" placeholder="João Silva" />
      <FormField name="email" type="email" :label="t('auth.email')" placeholder="seu@email.com" />
      <FormField name="password" type="password" :label="t('auth.password')" placeholder="••••••••" />
      <FormField name="accept" as="checkbox" :label="t('auth.acceptTerms')" />
      <button
        type="submit"
        :disabled="isSubmitting"
        class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:opacity-60"
      >
        {{ isSubmitting ? t('auth.registering') : t('auth.registerCta') }}
      </button>
    </form>

    <template #footer>
      {{ t('auth.hasAccount') }}
      <RouterLink to="/login" class="font-medium text-brand-500 hover:text-brand-600">{{ t('auth.loginLink') }}</RouterLink>
    </template>
  </AuthShell>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import FormField from '@/components/ui/FormField.vue'
import AuthShell from '@/components/layout/AuthShell.vue'

const { t } = useI18n()
usePageTitle(() => t('auth.registerTitle'))
const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()

const schema = toTypedSchema(
  yup.object({
    name: yup.string().min(3).required(t('auth.name')),
    email: yup.string().email().required(t('auth.email')),
    password: yup.string().min(6).required(t('auth.password')),
    accept: yup.boolean().oneOf([true]),
  })
)

const isSubmitting = ref(false)
const { handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: { name: '', email: '', password: '', accept: false },
})

const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true
  const ok = await auth.register(values.name, values.email, values.password)
  isSubmitting.value = false
  if (ok) {
    ui.notifySuccess(t('auth.registerSuccess'))
    router.push('/app')
  }
})
</script>
