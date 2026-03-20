<script setup lang="ts">
import { ref } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'

import type { BadgeVariant } from '@/components/primitives/Badge'

const theme = ref<'light' | 'dark'>('light')
const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

const brandSwatches = [
  { label: 'brand-default',  value: 'var(--veo-brand-default)' },
  { label: 'brand-hover',    value: 'var(--veo-brand-hover)' },
  { label: 'brand-subtle',   value: 'var(--veo-brand-subtle)' },
  { label: 'accent-default', value: 'var(--veo-accent-default)' },
  { label: 'accent-subtle',  value: 'var(--veo-accent-subtle)' },
]

const bgSwatches = [
  { label: 'bg-base',      value: 'var(--veo-bg-base)' },
  { label: 'bg-surface',   value: 'var(--veo-bg-surface)' },
  { label: 'bg-surface-2', value: 'var(--veo-bg-surface-2)' },
  { label: 'bg-surface-3', value: 'var(--veo-bg-surface-3)' },
]

const badgeVariants: BadgeVariant[] = ['default', 'green', 'yellow', 'red', 'purple']

const statusSwatches = [
  { label: 'success', value: 'var(--veo-status-success)' },
  { label: 'warning', value: 'var(--veo-status-warning)' },
  { label: 'error',   value: 'var(--veo-status-error)' },
  { label: 'info',    value: 'var(--veo-status-info)' },
]
</script>

<template>
  <div
    class="app"
    :data-theme="theme"
  >
    <main class="playground">
      <header class="playground__header">
        <div>
          <h1 class="playground__title">
            @veo/ui
          </h1>
          <p class="playground__subtitle">
            Design System Playground
          </p>
        </div>
        <button
          class="playground__theme-toggle"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? '☀ Light' : '☾ Dark' }}
        </button>
      </header>

      <section class="playground__section">
        <h2 class="playground__section-title">
          Brand
        </h2>
        <div class="playground__swatches">
          <div
            v-for="s in brandSwatches"
            :key="s.label"
            class="swatch"
            :style="{ background: s.value }"
          >
            <span class="swatch__label">{{ s.label }}</span>
          </div>
        </div>
      </section>

      <section class="playground__section">
        <h2 class="playground__section-title">
          Backgrounds
        </h2>
        <div class="playground__swatches">
          <div
            v-for="s in bgSwatches"
            :key="s.label"
            class="swatch swatch--bordered"
            :style="{ background: s.value }"
          >
            <span class="swatch__label">{{ s.label }}</span>
          </div>
        </div>
      </section>

      <section class="playground__section">
        <h2 class="playground__section-title">
          Status
        </h2>
        <div class="playground__swatches">
          <div
            v-for="s in statusSwatches"
            :key="s.label"
            class="swatch"
            :style="{ background: s.value }"
          >
            <span class="swatch__label">{{ s.label }}</span>
          </div>
        </div>
      </section>

      <section class="playground__section">
        <h2 class="playground__section-title">
          Badge
        </h2>
        <div class="playground__row">
          <div class="playground__group">
            <p class="playground__group-label">
              md (12px)
            </p>
            <div class="playground__badges">
              <VeoBadge
                v-for="v in badgeVariants"
                :key="v"
                :variant="v"
                :label="v"
              />
            </div>
          </div>
          <div class="playground__group">
            <p class="playground__group-label">
              sm (11px)
            </p>
            <div class="playground__badges">
              <VeoBadge
                v-for="v in badgeVariants"
                :key="v"
                :variant="v"
                :label="v"
                size="sm"
              />
            </div>
          </div>
          <div class="playground__group">
            <p class="playground__group-label">
              sem bullet
            </p>
            <div class="playground__badges">
              <VeoBadge
                v-for="v in badgeVariants"
                :key="v"
                :variant="v"
                :label="v"
                :show-bullet="false"
              />
            </div>
          </div>
        </div>
      </section>

      <section class="playground__section">
        <h2 class="playground__section-title">
          Tipografia
        </h2>
        <div class="playground__type-scale">
          <p class="type-h1">
            H1 — Montserrat ExtraBold 48px
          </p>
          <p class="type-h3">
            H3 — Montserrat Bold 32px
          </p>
          <p class="type-h5">
            H5 — Montserrat SemiBold 20px
          </p>
          <p class="type-body-large">
            Body Large — DM Sans 16px
          </p>
          <p class="type-body">
            Body — DM Sans 14px
          </p>
          <p class="type-body-small">
            Body Small — DM Sans 12px
          </p>
          <p class="type-caption">
            Caption — JetBrains Mono 12px
          </p>
          <p class="type-mono">
            Mono — JetBrains Mono 14px · 0x2F6FED
          </p>
        </div>
      </section>
    </main>
  </div>
</template>

<style lang="scss">
.app {
  min-height: 100vh;
  background-color: var(--veo-bg-base);
  transition: background-color var(--veo-transition-normal);
}

.playground {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 3rem;
  }

  &__title {
    @include text-heading-h2;
    color: var(--veo-text-primary);
  }

  &__subtitle {
    @include text-body;
    color: var(--veo-text-muted);
    margin-top: 0.25rem;
  }

  &__theme-toggle {
    @include text-body-medium;
    background: var(--veo-bg-surface);
    color: var(--veo-text-secondary);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-md);
    padding: 0.5rem 1rem;
    cursor: pointer;
    transition: all var(--veo-transition-fast);

    &:hover {
      border-color: var(--veo-border-strong);
      color: var(--veo-text-primary);
    }
  }

  &__section {
    margin-bottom: 2.5rem;
  }

  &__section-title {
    @include text-heading-h6;
    color: var(--veo-text-secondary);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--veo-border-default);
    letter-spacing: var(--veo-letter-spacing-xl);
    text-transform: uppercase;
  }

  &__swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  &__row {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  &__group-label {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &__badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    align-items: center;
  }

  &__type-scale {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background: var(--veo-bg-surface);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-lg);
    padding: 1.5rem;
  }
}

.swatch {
  width: 110px;
  height: 80px;
  border-radius: var(--veo-radius-md);
  display: flex;
  align-items: flex-end;
  padding: 0.5rem;
  box-shadow: var(--veo-shadow-sm);

  &--bordered {
    border: 1px solid var(--veo-border-default);
  }

  &__label {
    @include text-body-small;
    color: white;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  }
}

// Type scale demos
.type-h1      { @include text-heading-h1;         color: var(--veo-text-primary); }
.type-h3      { @include text-heading-h3;         color: var(--veo-text-primary); }
.type-h5      { @include text-heading-h5;         color: var(--veo-text-primary); }
.type-body-large { @include text-body-large;      color: var(--veo-text-primary); }
.type-body    { @include text-body;               color: var(--veo-text-secondary); }
.type-body-small { @include text-body-small;      color: var(--veo-text-muted); }
.type-caption { @include text-caption;            color: var(--veo-text-muted); }
.type-mono    { @include text-mono;               color: var(--veo-text-brand); }
</style>
