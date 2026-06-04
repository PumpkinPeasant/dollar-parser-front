<script setup lang="ts">
import SelectButton from '@/components/atoms/SelectButton.vue'
</script>

<template>
  <div class="filter-bar">
    <div class="filter-bar__controls">
      <SelectButton label="Москва" icon="⌖" />
      <SelectButton label="Все банки" />
    </div>

    <div class="filter-bar__updated">
      <span aria-hidden="true">↻</span>
      <span>Обновлено: сегодня, 09:30</span>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 32px 30px;
  border-bottom: 1px solid var(--color-line);
}

.filter-bar__controls {
  display: flex;
  gap: 14px;
}

.filter-bar__updated {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #8299bf;
  font-size: 15px;
  white-space: nowrap;
}

@media (max-width: 760px) {
  .filter-bar {
    align-items: flex-start;
    flex-direction: column;
    padding: 20px;
  }
}

@media (max-width: 560px) {
  .filter-bar__controls {
    width: 100%;
    flex-direction: column;
  }
}
</style>
