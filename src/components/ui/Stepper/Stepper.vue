<script setup lang="ts">
import type { StepperProps } from './Stepper.types'

const props = withDefaults(defineProps<StepperProps>(), {
  active: 0,
})

function stepClass(index: number) {
  return [
    'veo-stepper__marker',
    index < props.active && '-done',
    index === props.active && '-active',
    index > props.active && '-future',
  ].filter(Boolean)
}

function labelClass(index: number) {
  return [
    'veo-stepper__label',
    index > props.active && '-future',
  ].filter(Boolean)
}
</script>

<template>
  <ol class="veo-stepper">
    <li
      v-for="(step, index) in steps"
      :key="index"
      class="veo-stepper__step"
    >
      <span :class="stepClass(index)">
        <template v-if="index < active">&#10003;</template>
        <template v-else>{{ index + 1 }}</template>
      </span>

      <div class="veo-stepper__text">
        <span :class="labelClass(index)">{{ step.label }}</span>
        <span v-if="step.description" class="veo-stepper__description">{{ step.description }}</span>
      </div>

      <span v-if="index < steps.length - 1" class="veo-stepper__connector" aria-hidden="true"></span>
    </li>
  </ol>
</template>

<style lang="scss">
.veo-stepper {
  display: flex;
  align-items: center;
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;

  &__step {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
    gap: 8px;
  }

  &__marker {
    width: 24px;
    height: 24px;
    border-radius: 999px;
    flex-shrink: 0;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid;

    &.-done {
      background: #B7EB8C;
      color: var(--veo-text-primary);
      border-color: #B7EB8C;
    }

    &.-active {
      background: var(--veo-brand-default);
      color: var(--veo-text-on-brand);
      border-color: var(--veo-brand-default);
    }

    &.-future {
      background: var(--veo-bg-surface-2);
      color: var(--veo-text-disabled);
      border-color: var(--veo-border-default);
    }
  }

  &__text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  &__label {
    font-size: 12px;
    font-weight: 700;
    color: var(--veo-text-primary);

    &.-future {
      color: var(--veo-text-disabled);
    }
  }

  &__description {
    @include text-caption-small;
    color: var(--veo-text-muted);
  }

  &__connector {
    flex: 1;
    height: 1px;
    background: var(--veo-border-default);
    margin: 0 8px;
  }
}
</style>
