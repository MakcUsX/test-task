<template>
  <section class="onoff-task">
    <OnOffSlider v-model="isOn" aria-label="Питание" />

    <p class="onoff-task__state" aria-live="polite">
      Состояние: <strong>{{ isOn ? 'ON' : 'OFF' }}</strong>
    </p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import OnOffSlider from '../components/OnOffSlider.vue'

const isOn = ref(false)
</script>

<style scoped lang="scss">
.onoff-task {
  display: grid;
  justify-items: start;
  gap: 24px;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
}

.onoff-task__state {
  margin: 0;
  font-size: 16px;
  color: var(--app-text-main);

  strong {
    font-weight: 700;
  }
}
</style>
