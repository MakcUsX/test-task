<template>
  <button
    type="button"
    class="task-button"
    :class="[
      `task-button--${variant}`,
      forcedState ? `task-button--state-${forcedState}` : null,
    ]"
    :disabled="isDisabled"
  >
    <slot />
    <span v-if="withArrow" class="task-button__arrow" aria-hidden="true">▶</span>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'gray',
    validator: (value) =>
      ['gray', 'red-outline', 'red', 'green', 'green-outline', 'action'].includes(value),
  },
  // Принудительно отображает кнопку в одном из состояний (для шоурума/демо).
  // В обычном использовании оставляйте null — браузер сам отрисует :hover/:active.
  state: {
    type: String,
    default: null,
    validator: (value) =>
      value === null || ['default', 'hover', 'active', 'disabled'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  withArrow: {
    type: Boolean,
    default: false,
  },
})

const forcedState = computed(() => props.state)
const isDisabled = computed(() => props.disabled || props.state === 'disabled')
</script>

<style scoped lang="scss">
.task-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border: 1px solid var(--buttons-base-gray-border);
  border-radius: 4px;
  background: var(--buttons-base-gray-bg);
  color: #202020;
  font: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: filter 0.15s ease, background-color 0.15s ease;

  &:hover {
    filter: brightness(1.05);
  }

  &:active {
    filter: brightness(0.87);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    filter: none;
  }

  &__arrow {
    color: var(--buttons-danger);
    font-size: 10px;
    line-height: 1;
  }

  // ---- Варианты ----
  &--red-outline {
    border: 2px solid var(--buttons-danger);
    background: #ececec;
  }

  &--red {
    border: 1px solid #bb1a16;
    color: #ffffff;
    background: linear-gradient(180deg, #ee140f, #cb140f);
    font-weight: 700;
  }

  &--green {
    border: 1px solid #6f9e38;
    color: #ffffff;
    background: var(--buttons-success);
    font-weight: 700;
  }

  &--green-outline {
    border: 2px solid #7aa146;
    background: #ececec;
  }

  &--action {
    height: 36px;
    padding: 0 14px;
    gap: 8px;
    border: 1px solid #b4b4b4;
    border-radius: 5px;
    background: linear-gradient(180deg, #efefef, #dfdfdf);
    justify-content: flex-start;
  }

  // ---- Принудительные состояния (для шоурума) ----
  // Обычные :hover / :active работают как ожидается; эти классы нужны,
  // чтобы статически продемонстрировать визуал состояний на странице.
  &--state-hover {
    filter: brightness(1.05);
  }

  &--state-active {
    filter: brightness(0.87);
  }

  &--state-disabled {
    opacity: 0.45;
    cursor: not-allowed;
    filter: none;
  }
}
</style>
