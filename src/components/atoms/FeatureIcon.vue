<script setup lang="ts">
defineProps<{
  name: string
}>()
</script>

<template>
  <span class="feature-icon" aria-hidden="true">
    <svg v-if="name === 'bars'" viewBox="0 0 24 24">
      <path d="M5 19V9" />
      <path d="M12 19V5" />
      <path d="M19 19v-7" />
    </svg>
    <svg v-else-if="name === 'shield'" viewBox="0 0 24 24">
      <path d="M12 3 19 6v6c0 4.5-2.8 7.7-7 9-4.2-1.3-7-4.5-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-5" />
    </svg>
    <svg v-else viewBox="0 0 24 24">
      <path d="M12 6v6l4 2" />
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  </span>
</template>

<style scoped>
.feature-icon {
  display: grid;
  width: 68px;
  height: 68px;
  flex: 0 0 68px;
  place-items: center;
  border-radius: 50%;
  color: var(--color-blue);
  background: #edf5ff;
}

.feature-icon svg {
  width: 32px;
  height: 32px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2.2;
}
</style>
