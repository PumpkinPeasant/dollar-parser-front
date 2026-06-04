<script setup lang="ts">
import FeatureCard from '@/components/molecules/FeatureCard.vue'
import { features } from '@/data/rates'
</script>

<template>
  <section class="benefits-strip page-shell" aria-label="Преимущества">
    <div class="benefits-strip__panel">
      <FeatureCard v-for="feature in features" :key="feature.title" :feature="feature" />
    </div>
  </section>
</template>

<style scoped>
.benefits-strip {
  margin-top: 52px;
}

.benefits-strip__panel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 34px;
  padding: 38px 32px;
  border: 1px solid #e4edf8;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-soft);
}

.benefits-strip__panel > * + * {
  border-left: 1px solid var(--color-line);
  padding-left: 34px;
}

@media (max-width: 900px) {
  .benefits-strip__panel {
    grid-template-columns: 1fr;
  }

  .benefits-strip__panel > * + * {
    border-top: 1px solid var(--color-line);
    border-left: 0;
    padding-top: 24px;
    padding-left: 0;
  }
}
</style>
