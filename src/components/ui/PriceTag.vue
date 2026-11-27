<template>
  <span
    v-if="price === 0"
    class="font-bold text-success-600 dark:text-success-500"
    :class="SIZES[size]"
  >
    {{ t('common.free') }}
  </span>
  <div v-else class="flex flex-wrap items-baseline gap-2">
    <span class="font-bold text-heading" :class="SIZES[size]">{{ formatPrice(price, locale) }}</span>
    <span v-if="priceOld && priceOld > price" class="text-sm text-muted line-through">
      {{ formatPrice(priceOld, locale) }}
    </span>
    <span
      v-if="showBadge && pct > 0"
      class="rounded-full bg-error-50 px-2 py-0.5 text-xs font-semibold text-error-600 dark:bg-error-500/15 dark:text-error-500"
    >
      -{{ pct }}%
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatPrice, discountPercent } from '@/lib/format'

const props = withDefaults(
  defineProps<{
    price: number
    priceOld?: number
    size?: 'sm' | 'md' | 'lg'
    showBadge?: boolean
  }>(),
  { size: 'md', showBadge: false }
)

const { t, locale } = useI18n()

const SIZES = { sm: 'text-base', md: 'text-lg', lg: 'text-3xl' }

const pct = computed(() => discountPercent(props.price, props.priceOld))
</script>
