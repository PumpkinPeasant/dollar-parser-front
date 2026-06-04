<script setup lang="ts">
import BankRateRow from '@/components/molecules/BankRateRow.vue'
import FilterBar from '@/components/molecules/FilterBar.vue'
import { bankRates } from '@/data/rates'
</script>

<template>
  <section class="rates-table page-shell" aria-label="Курсы банков">
    <div class="rates-table__panel">
      <FilterBar />

      <div class="rates-table__head" aria-hidden="true">
        <span>Банк</span>
        <span>Покупка<br />USD</span>
        <span>Продажа<br />USD</span>
        <span>Обновление</span>
        <span></span>
      </div>

      <div class="rates-table__body">
        <BankRateRow v-for="rate in bankRates" :key="rate.bank" :rate="rate" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.rates-table {
  margin-top: 10px;
}

.rates-table__panel {
  border: 1px solid #e3ebf7;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: var(--shadow-panel);
  overflow: hidden;
}

.rates-table__head {
  display: grid;
  align-items: center;
  grid-template-columns: minmax(230px, 1.5fr) minmax(110px, 0.9fr) minmax(110px, 0.9fr) minmax(110px, 0.7fr) 28px;
  gap: 28px;
  padding: 25px 32px 20px;
  border-bottom: 1px solid var(--color-line);
  color: #5d75a1;
  font-size: 15px;
  line-height: 1.25;
}

.rates-table__head span {
  min-width: 0;
}

.rates-table__body {
  padding: 0 32px;
}

@media (max-width: 760px) {
  .rates-table__head {
    display: none;
  }

  .rates-table__body {
    padding: 0 20px;
  }
}
</style>
