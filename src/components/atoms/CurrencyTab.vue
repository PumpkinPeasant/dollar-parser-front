<script setup lang="ts">
import type { CurrencyOption } from '@/types/rates'

defineProps<{
  option: CurrencyOption
  active?: boolean
}>()
</script>

<template>
  <button class="currency-tab" :class="{ 'currency-tab_active': active }" type="button">
    <span class="currency-tab__flag">{{ option.icon }}</span>
    <span>{{ option.label }}</span>
  </button>
</template>

<style scoped>
.currency-tab {
  display: inline-flex;
  min-height: 56px;
  align-items: center;
  gap: 12px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: #587096;
  font-size: 17px;
  font-weight: 600;
  background: transparent;
}

.currency-tab_active {
  border-color: #cfe0f7;
  color: #1674f7;
  background: #ffffff;
  box-shadow: inset 0 0 0 2px #d8e6fb;
}

.currency-tab__flag {
  font-size: 24px;
  line-height: 1;
}

@media (max-width: 560px) {
  .currency-tab {
    flex: 1;
    justify-content: center;
    padding: 0 12px;
    font-size: 14px;
  }
}
</style>
