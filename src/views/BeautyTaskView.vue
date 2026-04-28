<template>
  <section class="beauty-task">
    <article class="button-mockup">
      <button type="button" class="blue-button is-default">Кнопка</button>
      <button type="button" class="blue-button is-hover">Кнопка</button>
      <button type="button" class="blue-button is-active">Кнопка</button>
    </article>
  </section>
</template>

<script setup></script>

<style scoped lang="scss">
.beauty-task {
  display: grid;
  justify-content: start;
}

.button-mockup {
  width: 180px;
  min-height: 209px;
  background: #4c73a5;
  padding: 30px 20px 22px;
  display: grid;
  gap: 12px;
}

.blue-button {
  height: 42px;
  border-radius: 28px;
  border: 1px solid var(--beauty-blue-button-border);
  font-size: 14px;
  font-weight: 700;
  color: #f7f9fc;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.4);
  cursor: pointer;

  &.is-default {
    background: linear-gradient(180deg, #6290c3, #4a6d97);
    box-shadow: inset 0 1px 0 rgba(169, 202, 234, 0.7), 0 1px 0 rgba(57, 82, 115, 0.8);
  }

  &.is-hover {
    background: linear-gradient(180deg, #6898cf, #537cae);
    box-shadow:
      inset 0 1px 0 rgba(188, 218, 245, 0.7),
      0 0 9px rgba(134, 177, 223, 0.65),
      0 1px 0 rgba(57, 82, 115, 0.85);
  }

  &.is-active {
    background: linear-gradient(180deg, #426896, #3f618b);
    box-shadow: inset 0 1px 0 rgba(40, 61, 92, 0.9), 0 1px 0 rgba(92, 128, 171, 0.4);
  }
}
</style>
