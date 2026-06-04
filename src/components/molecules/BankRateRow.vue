<script setup lang="ts">
import BankLogoPlaceholder from '@/components/atoms/BankLogoPlaceholder.vue'
import type { BankRate } from '@/types/rates'

defineProps<{
  rate: BankRate
}>()
</script>

<template>
  <article class="bank-row">
    <div class="bank-row__bank">
      <BankLogoPlaceholder :bank="rate" />
      <div>
        <h3>{{ rate.bank }}</h3>
        <div class="bank-row__rating">
          <span aria-hidden="true">★</span>
          <span>{{ rate.rating }}</span>
        </div>
      </div>
    </div>

    <strong class="bank-row__buy">{{ rate.buy }}</strong>
    <strong class="bank-row__sell">{{ rate.sell }}</strong>
    <time class="bank-row__time">{{ rate.updatedAt }}</time>
    <button class="bank-row__details" type="button" :aria-label="`Подробнее: ${rate.bank}`">›</button>
  </article>
</template>

<style scoped>
.bank-row {
  display: grid;
  min-height: 104px;
  align-items: center;
  grid-template-columns: minmax(230px, 1.5fr) minmax(110px, 0.9fr) minmax(110px, 0.9fr) minmax(110px, 0.7fr) 28px;
  gap: 28px;
  border-bottom: 1px solid var(--color-line);
}

.bank-row:last-child {
  border-bottom: 0;
}

.bank-row__bank {
  display: flex;
  align-items: center;
  gap: 18px;
}

.bank-row h3 {
  margin: 0 0 6px;
  color: #142340;
  font-size: 19px;
  font-weight: 800;
}

.bank-row__rating {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #55729e;
  font-size: 15px;
}

.bank-row__rating span:first-child {
  color: #ffbf3f;
}

.bank-row__buy,
.bank-row__sell {
  font-size: 25px;
  line-height: 1;
}

.bank-row__buy {
  color: var(--color-green);
}

.bank-row__sell {
  color: #07152d;
}

.bank-row__time {
  color: #6680ab;
  font-size: 17px;
}

.bank-row__details {
  width: 28px;
  height: 40px;
  border: 0;
  color: #6c86b2;
  font-size: 38px;
  line-height: 1;
  background: transparent;
}

@media (max-width: 760px) {
  .bank-row {
    grid-template-columns: 1fr auto;
    gap: 12px 18px;
    padding: 18px 0;
  }

  .bank-row__bank {
    grid-column: 1 / -1;
  }

  .bank-row__time {
    display: none;
  }

  .bank-row__details {
    grid-row: 2;
    grid-column: 2;
  }
}

@media (max-width: 560px) {
  .bank-row h3 {
    font-size: 16px;
  }

  .bank-row__buy,
  .bank-row__sell {
    font-size: 21px;
  }
}
</style>
