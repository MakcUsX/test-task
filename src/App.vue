<template>
  <div class="app-shell">
    <header class="app-header">
      <h1 class="app-title">Тестовые задания 1.0.1</h1>
      <p class="app-subtitle">Vue 3 Composition API SPA</p>
      <nav class="tabs" aria-label="Навигация по задачам">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          class="tab-link"
        >
          {{ tab.label }}
        </RouterLink>
      </nav>
    </header>

    <main class="task-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
const tabs = [
  { to: '/text', label: 'Текст' },
  { to: '/form', label: 'Форма' },
  { to: '/buttons', label: 'Кнопки' },
  { to: '/scheme', label: 'Схема' },
  { to: '/slider', label: 'Витрина' },
  { to: '/black-page', label: 'Чёрная страница' },
  { to: '/beauty', label: 'Красота' },
  { to: '/onoff', label: 'Переключатель' },
]
</script>

<style scoped lang="scss">
.app-shell {
  min-height: 100vh;
  background: #f2f4f8;
  color: var(--app-text-main);
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--app-header-bg);
  border-bottom: 1px solid #d9dde5;
  padding: 20px 24px 14px;
}

.app-title {
  margin: 0;
  font-size: 28px;
  line-height: 1.15;
}

.app-subtitle {
  margin: 8px 0 16px;
  color: var(--app-text-muted);
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tab-link {
  text-decoration: none;
  color: #1f2a3f;
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid var(--app-tab-border);
  background: var(--app-tab-bg);
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;

  &:hover {
    border-color: var(--app-tab-hover-border);
    background: var(--app-tab-hover-bg);
  }

  &.router-link-active {
    background: var(--app-tab-active);
    border-color: var(--app-tab-active);
    color: #ffffff;
  }
}

.task-content {
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px;
}

@media (max-width: 640px) {
  .app-header {
    padding: 16px;
  }

  .app-title {
    font-size: 23px;
  }

  .task-content {
    padding: 16px;
  }
}
</style>
