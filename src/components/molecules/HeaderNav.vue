<template>
  <nav class="header-nav" aria-label="Основная навигация">
    <a href="#">Курсы валют</a>
    <a href="#">Конвертер</a>
    <a href="#">Банки</a>
    <a href="#">Новости</a>
    <a href="#">О сервисе</a>
  </nav>
</template>

<style scoped>
.header-nav {
  display: flex;
  align-items: center;
  gap: 52px;
}

.header-nav a {
  color: #24395c;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.header-nav a:hover {
  color: var(--color-blue);
}

@media (max-width: 860px) {
  .header-nav {
    display: none;
  }
}
</style>
