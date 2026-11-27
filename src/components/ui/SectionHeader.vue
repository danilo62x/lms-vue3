<template>
  <div class="mb-6 flex items-end justify-between">
    <h2 class="text-xl font-bold text-heading sm:text-2xl">{{ title }}</h2>
    <RouterLink
      v-if="linkTo && linkLabel"
      :to="linkTo"
      class="text-sm font-medium text-brand-600 transition hover:text-brand-700"
    >
      {{ linkLabel }} →
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  linkTo?: string
  linkLabel?: string
}>()
</script>
