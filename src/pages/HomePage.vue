<script setup lang="ts">
import AppHeader from '@/components/organisms/AppHeader.vue'
import BenefitsStrip from '@/components/organisms/BenefitsStrip.vue'
import HeroSection from '@/components/organisms/HeroSection.vue'
import RatesTable from '@/components/organisms/RatesTable.vue'
</script>

<template>
  <div class="home-page">
    <AppHeader />
    <main>
      <HeroSection />
      <RatesTable />
      <BenefitsStrip />
    </main>
    <footer class="home-page__footer page-shell">
      Курсы валют носят информационный характер и не являются офертой.
    </footer>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
}

.home-page main {
  padding-bottom: 48px;
}

.home-page__footer {
  padding-bottom: 34px;
  color: #9aaed0;
  font-size: 14px;
  text-align: center;
}
</style>
