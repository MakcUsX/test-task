<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="ariaLabel"
    class="onoff-slider"
    :class="[
      { 'onoff-slider--on': modelValue },
      rollDirection ? `onoff-slider--rolling-${rollDirection}` : '',
    ]"
    @click="toggle"
  >
    <span class="onoff-slider__rim" aria-hidden="true">
      <span class="onoff-slider__track">
        <span class="onoff-slider__ball-outer">
          <span class="onoff-slider__ball-inner"></span>
        </span>
      </span>
    </span>
  </button>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  ariaLabel: {
    type: String,
    default: 'Переключатель',
  },
})

const emit = defineEmits(['update:modelValue'])

const rollDurationMs = 520
const rollDirection = ref('')
let rollResetTimer = null

function toggle() {
  const nextValue = !props.modelValue

  rollDirection.value = nextValue ? 'on' : 'off'

  if (rollResetTimer) {
    clearTimeout(rollResetTimer)
  }

  rollResetTimer = setTimeout(() => {
    rollDirection.value = ''
    rollResetTimer = null
  }, rollDurationMs)

  emit('update:modelValue', nextValue)
}

onBeforeUnmount(() => {
  if (rollResetTimer) {
    clearTimeout(rollResetTimer)
  }
})
</script>

<style scoped lang="scss">
@use 'sass:math';

// --- Размеры (взяты из пропорций gif: ~2:1 капсула, толстый белый обод). ---
$outer-width: 300px;
$outer-height: 160px;
$rim-thickness: 18px;
$track-width: $outer-width - $rim-thickness * 2;
$track-height: $outer-height - $rim-thickness * 2;
$ball-margin: 9px;
$ball-size: $track-height - $ball-margin * 2;
$ball-travel: $track-width - $ball-size - $ball-margin * 2;

// Угол качения: (расстояние / окружность) * 360°.
$ball-roll: math.div($ball-travel, math.$pi * $ball-size) * 360deg;

// --- Регистрируем custom-properties как <color>, чтобы их можно было ---
// --- интерполировать (без @property переход между цветами в gradient ---
// --- не работает — браузер не знает, что это цвета). ---
@property --track-c1 {
  syntax: '<color>';
  inherits: false;
  initial-value: #d24545;
}
@property --track-c2 {
  syntax: '<color>';
  inherits: false;
  initial-value: #b3302f;
}
@property --track-c3 {
  syntax: '<color>';
  inherits: false;
  initial-value: #8e1f1d;
}

@property --ball-c1 {
  syntax: '<color>';
  inherits: false;
  initial-value: #ef7f7f;
}
@property --ball-c2 {
  syntax: '<color>';
  inherits: false;
  initial-value: #d65050;
}
@property --ball-c3 {
  syntax: '<color>';
  inherits: false;
  initial-value: #b83434;
}
@property --ball-c4 {
  syntax: '<color>';
  inherits: false;
  initial-value: #832020;
}

.onoff-slider {
  display: inline-block;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  outline: none;

  &:focus-visible .onoff-slider__rim {
    box-shadow:
      0 12px 28px rgba(60, 30, 30, 0.18),
      0 2px 4px rgba(60, 30, 30, 0.08),
      0 0 0 3px rgba(214, 70, 70, 0.5);
  }
}

// --- Внешний белый обод капсулы ---
.onoff-slider__rim {
  position: relative;
  display: block;
  width: $outer-width;
  height: $outer-height;
  padding: $rim-thickness;
  border-radius: $outer-height * 0.5;
  box-sizing: border-box;

  background: linear-gradient(180deg, #ffffff 0%, #f4eeea 55%, #e7ddd6 100%);

  box-shadow:
    inset 0 2px 3px rgba(255, 255, 255, 0.9),
    inset 0 -2px 4px rgba(120, 60, 60, 0.18),
    0 12px 28px rgba(60, 30, 30, 0.22),
    0 2px 4px rgba(60, 30, 30, 0.1);
}

// --- Внутренняя «луза» — цвета хранятся в переменных, чтобы транзишились ---
.onoff-slider__track {
  position: relative;
  display: block;
  width: $track-width;
  height: $track-height;
  border-radius: $track-height * 0.5;

  // Контекст для translate3d-анимаций: шарик едет поверх углубления.
  perspective: 420px;
  perspective-origin: 50% 50%;
  transform-style: preserve-3d;

  background: radial-gradient(
    120% 90% at 50% 30%,
    var(--track-c1) 0%,
    var(--track-c2) 55%,
    var(--track-c3) 100%
  );

  box-shadow:
    inset 0 8px 16px rgba(40, 0, 0, 0.55),
    inset 0 -3px 8px rgba(255, 255, 255, 0.18),
    inset 6px 0 12px rgba(40, 5, 5, 0.35),
    inset -6px 0 12px rgba(40, 5, 5, 0.35);

  transition:
    --track-c1 0.45s ease,
    --track-c2 0.45s ease,
    --track-c3 0.45s ease;
}

$roll-ease: cubic-bezier(0.28, 0.02, 0.22, 1);
$roll-duration: 0.52s;

@keyframes roll-to-on {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }

  34% {
    transform: translate3d($ball-travel * 0.34, -5px, 0) scale(0.98, 1.02);
  }

  66% {
    transform: translate3d($ball-travel * 0.78, 3px, 0) scale(1.015, 0.985);
  }

  86% {
    transform: translate3d($ball-travel * 0.96, -1px, 0) scale(1);
  }

  100% {
    transform: translate3d($ball-travel, 0, 0) scale(1);
  }
}

@keyframes roll-to-off {
  0% {
    transform: translate3d($ball-travel, 0, 0) scale(1);
  }

  34% {
    transform: translate3d($ball-travel * 0.66, -5px, 0) scale(0.98, 1.02);
  }

  66% {
    transform: translate3d($ball-travel * 0.22, 3px, 0) scale(1.015, 0.985);
  }

  86% {
    transform: translate3d($ball-travel * 0.04, -1px, 0) scale(1);
  }

  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes surface-roll-to-on {
  0% {
    transform: rotate(0deg) translateZ(0);
  }

  100% {
    transform: rotate(-$ball-roll) translateZ(0);
  }
}

@keyframes surface-roll-to-off {
  0% {
    transform: rotate(-$ball-roll) translateZ(0);
  }

  100% {
    transform: rotate(0deg) translateZ(0);
  }
}

@keyframes highlight-roll-to-on {
  0%,
  100% {
    opacity: 0.9;
    transform: translate3d(0, 0, 0) scale(1);
  }

  46% {
    opacity: 0.5;
    transform: translate3d(21px, 16px, 0) scale(0.78);
  }

  72% {
    opacity: 0.85;
    transform: translate3d(7px, -4px, 0) scale(1.04);
  }
}

@keyframes highlight-roll-to-off {
  0%,
  100% {
    opacity: 0.9;
    transform: translate3d(0, 0, 0) scale(1);
  }

  46% {
    opacity: 0.5;
    transform: translate3d(-18px, 16px, 0) scale(0.78);
  }

  72% {
    opacity: 0.85;
    transform: translate3d(-5px, -4px, 0) scale(1.04);
  }
}

// --- Внешний слой: только сдвиг по треку (без вращения самого круга в плоскости) ---
.onoff-slider__ball-outer {
  position: absolute;
  top: $ball-margin;
  left: $ball-margin;
  width: $ball-size;
  height: $ball-size;
  transform-style: preserve-3d;
  transform: translate3d(0, 0, 0);
  transition: transform $roll-duration $roll-ease;
}

// --- Внутренний слой: вращает градиент и блик, чтобы сдвиг читался как перекат ---
.onoff-slider__ball-inner {
  position: relative;
  display: block;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  transform-origin: center center;
  transform: rotate(0deg) translateZ(0);

  background: radial-gradient(
    circle at 32% 28%,
    var(--ball-c1) 0%,
    var(--ball-c2) 28%,
    var(--ball-c3) 60%,
    var(--ball-c4) 95%
  );

  box-shadow:
    inset -6px -8px 16px rgba(40, 5, 5, 0.55),
    inset 4px 4px 10px rgba(255, 220, 220, 0.4),
    0 8px 14px rgba(30, 5, 5, 0.55),
    0 3px 6px rgba(30, 5, 5, 0.3);

  transition:
    transform $roll-duration $roll-ease,
    --ball-c1 $roll-duration ease,
    --ball-c2 $roll-duration ease,
    --ball-c3 $roll-duration ease,
    --ball-c4 $roll-duration ease,
    box-shadow $roll-duration ease;

  &::before {
    content: '';
    position: absolute;
    top: 12%;
    left: 13%;
    width: 54%;
    height: 44%;
    border-radius: 50%;
    background: radial-gradient(
      ellipse at 35% 35%,
      rgba(255, 255, 255, 0.62) 0%,
      rgba(255, 255, 255, 0.32) 34%,
      rgba(255, 255, 255, 0) 72%
    );
    filter: blur(0.5px);
    opacity: 0.9;
    pointer-events: none;
    transform: translate3d(0, 0, 0) scale(1);
    transform-origin: center;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background:
      radial-gradient(circle at 68% 72%, rgba(40, 0, 0, 0.28) 0%, rgba(40, 0, 0, 0) 36%),
      linear-gradient(135deg, rgba(255, 255, 255, 0) 42%, rgba(255, 255, 255, 0.16) 51%, rgba(255, 255, 255, 0) 60%);
    opacity: 0.55;
    pointer-events: none;
  }
}

// --- ON: шарик едет вправо и «перекатывается», луза — зелёная ---
.onoff-slider--on {
  .onoff-slider__track {
    --track-c1: #5fd06a;
    --track-c2: #36a040;
    --track-c3: #1c6e26;
  }

  .onoff-slider__ball-outer {
    transform: translate3d($ball-travel, 0, 0);
  }

  .onoff-slider__ball-inner {
    transform: rotate(-$ball-roll) translateZ(0);

    --ball-c1: #c8f5a8;
    --ball-c2: #6bd06b;
    --ball-c3: #2fa436;
    --ball-c4: #155b1c;

    box-shadow:
      inset -6px -8px 16px rgba(5, 50, 10, 0.55),
      inset 4px 4px 10px rgba(220, 255, 220, 0.45),
      0 8px 14px rgba(5, 40, 10, 0.55),
      0 3px 6px rgba(5, 40, 10, 0.3);
  }
}

.onoff-slider--rolling-on {
  .onoff-slider__ball-outer {
    animation: roll-to-on $roll-duration $roll-ease both;
  }

  .onoff-slider__ball-inner {
    animation: surface-roll-to-on $roll-duration $roll-ease both;
  }

  .onoff-slider__ball-inner::before {
    animation: highlight-roll-to-on $roll-duration $roll-ease both;
  }
}

.onoff-slider--rolling-off {
  .onoff-slider__ball-outer {
    animation: roll-to-off $roll-duration $roll-ease both;
  }

  .onoff-slider__ball-inner {
    animation: surface-roll-to-off $roll-duration $roll-ease both;
  }

  .onoff-slider__ball-inner::before {
    animation: highlight-roll-to-off $roll-duration $roll-ease both;
  }
}
</style>
