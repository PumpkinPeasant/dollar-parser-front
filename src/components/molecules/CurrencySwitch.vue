<script setup lang="ts">
import CurrencyTab from '@/components/atoms/CurrencyTab.vue'
import type { CurrencyCode, CurrencyOption } from '@/types/rates'

defineProps<{
  options: CurrencyOption[]
  activeCode: CurrencyCode
}>()
</script>

<template>
  <div class="currency-switch" aria-label="Выбор валюты">
    <CurrencyTab
      v-for="option in options"
      :key="option.code"
      :option="option"
      :active="option.code === activeCode"
    />
  </div>
</template>

<style scoped>
.currency-switch {
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: 1px solid #d9e5f3;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.7);
  overflow: hidden;
}

@media (max-width: 560px) {
  .currency-switch {
    display: flex;
    width: 100%;
  }
}
</style>
