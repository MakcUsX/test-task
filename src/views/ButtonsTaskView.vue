<template>
  <section class="buttons-task">
    <div class="showcase">
      <TaskButton
        v-for="cell in showcaseCells"
        :key="cell.key"
        :variant="cell.variant"
        :state="cell.state"
        :with-arrow="cell.withArrow"
      >
        Просмотреть
      </TaskButton>
    </div>

    <div class="actions">
      <TaskButton
        v-for="action in actions"
        :key="action.text"
        variant="action"
      >
        <span class="actions__icon" aria-hidden="true">{{ action.icon }}</span>
        {{ action.text }}
      </TaskButton>
    </div>
  </section>
</template>

<script setup>
import TaskButton from '../components/TaskButton.vue'

// Состояния кнопок
const states = ['default', 'hover', 'active', 'disabled']

const variants = [
  { id: 'gray', variant: 'gray', withArrow: false },
  { id: 'red-outline', variant: 'red-outline', withArrow: false },
  { id: 'red', variant: 'red', withArrow: false },
  { id: 'gray-arrow', variant: 'gray', withArrow: true },
  { id: 'green', variant: 'green', withArrow: false },
  { id: 'green-outline', variant: 'green-outline', withArrow: false },
]

// Варианты кнопок
const showcaseCells = states.flatMap((state) =>
  variants.map((v) => ({
    key: `${state}-${v.id}`,
    state,
    variant: v.variant,
    withArrow: v.withArrow,
  })),
)

const actions = [
  { icon: '✎', text: 'Редактировать' },
  { icon: '⤴', text: 'Выгрузить в Excel' },
  { icon: '✕', text: 'Удалить список' },
  { icon: '🖨', text: 'Распечатать' },
  { icon: '⤓', text: 'Загрузить из файла' },
]
</script>

<style scoped lang="scss">
.buttons-task {
  background: #ededed;
  border: 1px solid #d7d7d7;
  border-radius: 2px;
  padding: 28px 32px 32px;
  display: grid;
  gap: 22px;
}

.showcase {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px 14px;
}

.showcase :deep(.task-button) {
  width: 100%;
}

.actions {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.actions :deep(.task-button) {
  width: 100%;
}

.actions__icon {
  font-size: 14px;
  line-height: 1;
}

@media (max-width: 900px) {
  .buttons-task {
    padding: 18px;
  }

  .showcase {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .actions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .showcase {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .actions {
    grid-template-columns: 1fr;
  }
}
</style>
