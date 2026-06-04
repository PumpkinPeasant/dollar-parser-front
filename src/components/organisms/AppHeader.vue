<script setup lang="ts">
import BrandMark from '@/components/atoms/BrandMark.vue'
import HeaderNav from '@/components/molecules/HeaderNav.vue'
</script>

<template>
  <header class="app-header">
    <div class="page-shell app-header__inner">
      <a class="app-header__brand" href="#">
        <BrandMark />
        <span>BestKurs</span>
      </a>

      <HeaderNav />

      <button class="app-header__locale" type="button">
        <span>RU</span>
        <span aria-hidden="true">⌄</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: rgba(255, 255, 255, 0.74);
  border-bottom: 1px solid #e5edf7;
  backdrop-filter: blur(18px);
}

.app-header__inner {
  display: flex;
  height: 104px;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.app-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  color: #0c1a33;
  font-size: 21px;
  font-weight: 800;
  text-decoration: none;
}

.app-header__locale {
  display: inline-flex;
  min-width: 64px;
  height: 40px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0;
  border-radius: 10px;
  color: #20395f;
  background: #edf4ff;
}

@media (max-width: 560px) {
  .app-header__inner {
    height: 76px;
  }
}
</style>
