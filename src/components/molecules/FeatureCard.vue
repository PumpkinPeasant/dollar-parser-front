<script setup lang="ts">
import FeatureIcon from '@/components/atoms/FeatureIcon.vue'
import type { FeatureItem } from '@/types/rates'

defineProps<{
  feature: FeatureItem
}>()
</script>

<template>
  <article class="feature-card">
    <FeatureIcon :name="feature.icon" />
    <div>
      <h3>{{ feature.title }}</h3>
      <p>{{ feature.text }}</p>
    </div>
  </article>
</template>

<style scoped>
.feature-card {
  display: flex;
  align-items: center;
  gap: 22px;
  min-width: 0;
}

.feature-card h3 {
  margin: 0 0 9px;
  color: #10203e;
  font-size: 17px;
  font-weight: 800;
}

.feature-card p {
  max-width: 270px;
  margin: 0;
  color: #7188b0;
  font-size: 15px;
  line-height: 1.55;
}
</style>
