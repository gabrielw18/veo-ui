import { ref, watch } from 'vue'

import type { Preview } from '@storybook/vue3-vite'

import '@/styles/globals.scss'

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark',  icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    (story, context) => ({
      setup() {
        const theme = ref(context.globals['theme'] ?? 'light')
        watch(() => context.globals['theme'], (v) => { theme.value = v ?? 'light' })
        return { story, theme }
      },
      template: `
        <div :data-theme="theme" style="padding: 2rem; background: var(--veo-bg-base); display: flex; justify-content: center; align-items: center;">
          <story />
        </div>
      `,
    }),
  ],

  tags: ['autodocs'],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date:  /Date$/i,
      },
      sort: 'requiredFirst',
    },
    docs: {
      toc: true,
    },
    a11y: { test: 'todo' },
    backgrounds: { disable: true },
  },
}

export default preview
