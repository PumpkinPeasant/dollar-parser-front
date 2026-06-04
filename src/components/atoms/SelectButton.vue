<script setup lang="ts">
defineProps<{
  label: string
  icon?: string
}>()
</script>

<template>
  <button class="select-button" type="button">
    <span v-if="icon" class="select-button__icon">{{ icon }}</span>
    <span>{{ label }}</span>
    <span class="select-button__chevron" aria-hidden="true">⌄</span>
  </button>
</template>

<style scoped>
.select-button {
  display: inline-flex;
  min-width: 144px;
  min-height: 56px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 20px;
  border: 1px solid #dce7f5;
  border-radius: 10px;
  color: #253a60;
  background: #ffffff;
  box-shadow: 0 8px 22px rgba(37, 83, 139, 0.06);
}

.select-button__icon,
.select-button__chevron {
  color: #6383b5;
}

@media (max-width: 560px) {
  .select-button {
    width: 100%;
  }
}
</style>
