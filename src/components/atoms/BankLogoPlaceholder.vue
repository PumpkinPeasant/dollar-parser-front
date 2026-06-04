<script setup lang="ts">
import type { BankRate } from '@/types/rates'

defineProps<{
  bank: Pick<BankRate, 'mark' | 'logoTone'>
}>()
</script>

<template>
  <div class="bank-logo" :class="`bank-logo_${bank.logoTone}`" aria-hidden="true">
    {{ bank.mark }}
  </div>
</template>

<style scoped>
.bank-logo {
  display: grid;
  width: 58px;
  height: 58px;
  flex: 0 0 58px;
  place-items: center;
  border-radius: 12px;
  color: #ffffff;
  font-size: 26px;
  font-weight: 800;
  box-shadow: 0 12px 24px rgba(45, 73, 124, 0.12);
}

.bank-logo_green {
  background: linear-gradient(145deg, #16c44b, #0fa43b);
}

.bank-logo_yellow {
  color: #0f1f3d;
  background: linear-gradient(145deg, #ffe51c, #f7c800);
}

.bank-logo_blue {
  background: linear-gradient(145deg, #1388ff, #0966d9);
}

.bank-logo_red {
  background: linear-gradient(145deg, #ff5548, #e9291d);
}

.bank-logo_navy {
  background: linear-gradient(145deg, #1478ff, #0758d6);
}

.bank-logo_black {
  background: linear-gradient(145deg, #232323, #050505);
}

.bank-logo_cyan {
  background: linear-gradient(145deg, #eaf7ff, #ffffff);
  color: #1b69d7;
}

.bank-logo_pink {
  background: linear-gradient(145deg, #ff7a8d, #d71954);
}

@media (max-width: 560px) {
  .bank-logo {
    width: 48px;
    height: 48px;
    flex-basis: 48px;
    font-size: 21px;
  }
}
</style>
