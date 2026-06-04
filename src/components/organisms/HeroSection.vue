<script setup lang="ts">
import heroImage from '@/assets/images/asset_1.png'
import CurrencySwitch from '@/components/molecules/CurrencySwitch.vue'
import { currencyOptions } from '@/data/rates'
</script>

<template>
  <section class="hero-section page-shell">
    <div class="hero-section__content">
      <div class="hero-section__copy">
        <h1>Курс доллара в банках</h1>
        <p>Сравните курс доллара США в разных банках и выберите лучшее предложение</p>
        <CurrencySwitch :options="currencyOptions" active-code="USD" />
      </div>

      <img class="hero-section__image" :src="heroImage" alt="" aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-top: 54px;
}

.hero-section__content {
  display: grid;
  align-items: center;
  grid-template-columns: minmax(0, 560px) minmax(320px, 1fr);
  gap: 56px;
}

.hero-section__copy {
  position: relative;
  z-index: 1;
}

.hero-section h1 {
  max-width: 620px;
  margin: 0 0 26px;
  color: #0d1b34;
  font-size: 50px;
  font-weight: 800;
  line-height: 1.12;
}

.hero-section p {
  max-width: 530px;
  margin: 0 0 44px;
  color: #34486c;
  font-size: 20px;
  line-height: 1.55;
}

.hero-section__image {
  width: 100%;
  max-width: 570px;
  justify-self: end;
  filter: drop-shadow(0 28px 42px rgba(59, 113, 182, 0.12));
}

@media (max-width: 900px) {
  .hero-section__content {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .hero-section__image {
    max-width: 520px;
    justify-self: center;
    margin-top: -20px;
  }
}

@media (max-width: 560px) {
  .hero-section {
    padding-top: 34px;
  }

  .hero-section h1 {
    font-size: 36px;
  }

  .hero-section p {
    margin-bottom: 28px;
    font-size: 17px;
  }
}
</style>
