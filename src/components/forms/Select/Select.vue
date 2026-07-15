<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { SelectEmits, SelectOption, SelectProps } from './Select.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SelectProps>(), {
  state:          'default',
  options:        () => [],
  showHelperText: true,
  size:           'md',
  teleport:       true,
})

const emit = defineEmits<SelectEmits>()

const autoId = useId()
const fieldId = computed(() => props.id ?? autoId)
const listboxId = computed(() => `${fieldId.value}-listbox`)

const trigger = ref<HTMLElement | null>(null)
const listbox = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const activeIndex = ref(-1)
const coords = ref({ top: 0, left: 0, width: 0 })
const dropUp = ref(false)

const classList = computed(() => [
  'veo-select',
  `-${props.state}`,
  `-${props.size}`,
  props.disabled && '-disabled',
  isOpen.value && '-open',
].filter(Boolean))

function sameValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (a == null || b == null) return a == b
  return String(a) === String(b)
}

const selectedOption = computed(() =>
  props.options.find(option => sameValue(option.value, props.modelValue)),
)

const displayLabel = computed(() => {
  if (selectedOption.value) return selectedOption.value.label
  return props.placeholder ?? ''
})

const isPlaceholder = computed(() => !selectedOption.value)

const enabledIndexes = computed(() =>
  props.options
    .map((option, index) => ({ option, index }))
    .filter(({ option }) => !option.disabled)
    .map(({ index }) => index),
)

function updatePosition(): void {
  const el = trigger.value
  if (!el) return

  const rect = el.getBoundingClientRect()
  const gap = 4
  const listEl = listbox.value
  const listHeight = listEl?.offsetHeight ?? 240
  const spaceBelow = window.innerHeight - rect.bottom
  const spaceAbove = rect.top
  const shouldFlip = spaceBelow < listHeight + gap && spaceAbove > spaceBelow

  dropUp.value = shouldFlip
  coords.value = {
    top:  shouldFlip ? rect.top - gap : rect.bottom + gap,
    left: rect.left,
    width: rect.width,
  }
}

const listStyle = computed(() => {
  const style: Record<string, string> = {
    left:  `${String(coords.value.left)}px`,
    width: `${String(coords.value.width)}px`,
  }
  if (dropUp.value) {
    style.top = 'auto'
    style.bottom = `${String(window.innerHeight - coords.value.top)}px`
  }
  else {
    style.top = `${String(coords.value.top)}px`
    style.bottom = 'auto'
  }
  return style
})

async function open(): Promise<void> {
  if (props.disabled) return
  isOpen.value = true
  const selectedIdx = props.options.findIndex(option =>
    sameValue(option.value, props.modelValue),
  )
  activeIndex.value = selectedIdx >= 0
    ? selectedIdx
    : (enabledIndexes.value[0] ?? -1)
  await nextTick()
  updatePosition()
  requestAnimationFrame(() => {
    updatePosition()
    scrollActiveIntoView()
  })
}

function close(): void {
  isOpen.value = false
  activeIndex.value = -1
}

function toggle(): void {
  if (props.disabled) return
  if (isOpen.value) close()
  else void open()
}

function selectOption(option: SelectOption): void {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
  close()
  trigger.value?.focus()
}

function scrollActiveIntoView(): void {
  const list = listbox.value
  if (!list || activeIndex.value < 0) return
  const option = list.querySelector<HTMLElement>(`[data-index="${String(activeIndex.value)}"]`)
  option?.scrollIntoView({ block: 'nearest' })
}

function moveActive(delta: number): void {
  const indexes = enabledIndexes.value
  if (!indexes.length) return
  const currentPos = indexes.indexOf(activeIndex.value)
  let nextPos: number
  if (currentPos === -1) {
    nextPos = delta > 0 ? 0 : indexes.length - 1
  }
  else {
    nextPos = (currentPos + delta + indexes.length) % indexes.length
  }
  activeIndex.value = indexes[nextPos]!
  void nextTick(scrollActiveIntoView)
}

function onTriggerKeydown(e: KeyboardEvent): void {
  if (props.disabled) return

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      if (!isOpen.value) void open()
      else moveActive(1)
      break
    case 'ArrowUp':
      e.preventDefault()
      if (!isOpen.value) void open()
      else moveActive(-1)
      break
    case 'Enter':
    case ' ':
      e.preventDefault()
      if (!isOpen.value) {
        void open()
      }
      else if (activeIndex.value >= 0) {
        const option = props.options[activeIndex.value]
        if (option) selectOption(option)
      }
      break
    case 'Escape':
      if (isOpen.value) {
        e.preventDefault()
        close()
      }
      break
    case 'Tab':
      close()
      break
    default:
      break
  }
}

function onPointerDown(e: MouseEvent): void {
  if (!isOpen.value) return
  const target = e.target as Node
  if (trigger.value?.contains(target)) return
  if (listbox.value?.contains(target)) return
  close()
}

function onScrollOrResize(): void {
  if (!isOpen.value) return
  updatePosition()
}

watch(() => props.disabled, (disabled) => {
  if (disabled) close()
})

onMounted(() => {
  document.addEventListener('mousedown', onPointerDown)
  window.addEventListener('scroll', onScrollOrResize, true)
  window.addEventListener('resize', onScrollOrResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onPointerDown)
  window.removeEventListener('scroll', onScrollOrResize, true)
  window.removeEventListener('resize', onScrollOrResize)
})
</script>

<template>
  <div
    :class="classList"
    v-bind="$attrs"
  >
    <label
      v-if="label"
      :id="`${fieldId}-label`"
      :for="fieldId"
      class="veo-select__label"
    >
      {{ label }}
    </label>

    <button
      :id="fieldId"
      ref="trigger"
      type="button"
      class="veo-select__trigger"
      :disabled="disabled"
      role="combobox"
      :aria-expanded="isOpen"
      :aria-controls="listboxId"
      aria-haspopup="listbox"
      :aria-labelledby="label ? `${fieldId}-label` : undefined"
      :aria-activedescendant="isOpen && activeIndex >= 0 ? `${fieldId}-opt-${activeIndex}` : undefined"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <span
        class="veo-select__value"
        :class="{ '-placeholder': isPlaceholder }"
      >
        {{ displayLabel }}
      </span>
      <span class="veo-select__icon" aria-hidden="true">
        <VeoIcon icon="AltArrowDown" :size="size === 'sm' ? 12 : 14" weight="Bold" />
      </span>
    </button>

    <Teleport to="body" :disabled="!teleport">
      <Transition name="veo-select-list">
        <ul
          v-if="isOpen"
          :id="listboxId"
          ref="listbox"
          class="veo-select__list"
          :class="[`-${size}`, { '-teleport': teleport, '-up': dropUp }]"
          :style="teleport ? listStyle : undefined"
          role="listbox"
          :aria-labelledby="label ? `${fieldId}-label` : undefined"
        >
          <li
            v-for="(option, index) in options"
            :id="`${fieldId}-opt-${index}`"
            :key="`${String(option.value)}-${index}`"
            :data-index="index"
            role="option"
            class="veo-select__option"
            :class="{
              '-selected': sameValue(option.value, modelValue),
              '-active': index === activeIndex,
              '-disabled': option.disabled,
            }"
            :aria-selected="sameValue(option.value, modelValue)"
            :aria-disabled="option.disabled || undefined"
            @mousedown.prevent
            @click="selectOption(option)"
            @mouseenter="!option.disabled && (activeIndex = index)"
          >
            <span class="veo-select__option-label">{{ option.label }}</span>
            <VeoIcon
              v-if="sameValue(option.value, modelValue)"
              icon="CheckRead"
              :size="14"
              weight="Bold"
              class="veo-select__check"
              aria-hidden="true"
            />
          </li>
        </ul>
      </Transition>
    </Teleport>

    <p
      v-if="showHelperText && helperText"
      class="veo-select__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-select {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-1);
  min-width: 0;

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-2);
    width: 100%;
    min-width: 0;
    height: 44px;
    padding: 0 12px 0 15px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    @include text-body;
    color: var(--veo-text-primary);
    cursor: pointer;
    text-align: left;
    transition:
      border-color var(--veo-transition-fast),
      box-shadow var(--veo-transition-fast);

    &:focus,
    &:focus-visible {
      outline: none;
      border-color: var(--veo-border-brand, var(--veo-border-strong));
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-brand-default) 18%, transparent);
    }

    &:hover:not(:disabled) {
      border-color: var(--veo-border-strong);
    }
  }

  &__value {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &.-placeholder {
      color: var(--veo-text-muted);
    }
  }

  &__icon {
    flex-shrink: 0;
    display: inline-flex;
    color: var(--veo-text-primary);
    transition: transform var(--veo-transition-fast);
  }

  &.-open .veo-select__icon {
    transform: rotate(180deg);
  }

  &__list {
    z-index: var(--veo-z-popover, 1100);
    margin: 0;
    padding: var(--veo-space-1);
    list-style: none;
    background-color: var(--veo-bg-surface);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-md);
    @include elevation('md');
    max-height: 280px;
    overflow-y: auto;
    box-sizing: border-box;

    &.-teleport {
      position: fixed;
    }

    &:not(.-teleport) {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
    }
  }

  &__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-3);
    box-sizing: border-box;
    height: 44px;
    min-height: 44px;
    padding: 0 12px 0 15px;
    border-radius: var(--veo-radius-sm);
    @include text-body;
    color: var(--veo-text-primary);
    cursor: pointer;

    &.-active {
      background-color: var(--veo-bg-surface-2);
    }

    &.-selected {
      color: var(--veo-text-primary);
      font-weight: var(--veo-font-weight-semibold);
    }

    &.-selected.-active,
    &.-selected:hover {
      background-color: color-mix(in srgb, var(--veo-brand-default) 12%, var(--veo-bg-surface-2));
    }

    &.-disabled {
      color: var(--veo-text-disabled);
      cursor: not-allowed;
    }
  }

  &__option-label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__check {
    flex-shrink: 0;
    color: var(--veo-brand-default);
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &.-sm .veo-select__trigger {
    height: 32px;
    padding: 0 10px;
    border-radius: 10px;
    font-size: var(--veo-font-size-sm);
  }

  /* size na listbox (teleport sai do ancestral .-sm) */
  &__list.-sm .veo-select__option {
    height: 32px;
    min-height: 32px;
    padding: 0 10px;
    font-size: var(--veo-font-size-sm);
  }

  &.-error {
    .veo-select__trigger {
      border-color: var(--veo-status-error);

      &:focus,
      &:focus-visible {
        border-color: var(--veo-status-error);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-status-error) 18%, transparent);
      }
    }

    .veo-select__icon,
    .veo-select__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-select__trigger {
      border-color: var(--veo-status-success);
    }

    .veo-select__icon,
    .veo-select__helper {
      color: var(--veo-status-success);
    }
  }

  &.-disabled {
    .veo-select__trigger {
      background-color: var(--veo-bg-surface-3);
      border-color: var(--veo-bg-surface-3);
      color: var(--veo-text-disabled);
      cursor: not-allowed;
    }

    .veo-select__label,
    .veo-select__icon,
    .veo-select__value {
      color: var(--veo-text-disabled);
    }
  }

}
</style>

<style lang="scss">
.veo-select-list-enter-active,
.veo-select-list-leave-active {
  transition: opacity var(--veo-transition-fast), transform var(--veo-transition-fast);
}

.veo-select-list-enter-from,
.veo-select-list-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
