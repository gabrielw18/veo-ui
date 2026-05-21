import { resolve } from 'path'
import { fileURLToPath } from 'url'

import type { StorybookConfig } from '@storybook/vue3-vite'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(ts|tsx)',
  ],

  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@chromatic-com/storybook',
    '@storybook/addon-vitest'
  ],

  framework: '@storybook/vue3-vite',

  viteFinal(config) {
    config.base = process.env.STORYBOOK_BASE_PATH ?? '/'

    // Mirror vite.config.ts: path alias + SCSS additionalData
    config.resolve ??= {}
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': resolve(__dirname, '../src'),
    }

    config.css ??= {}
    config.css.preprocessorOptions ??= {}
    config.css.preprocessorOptions.scss = {
      additionalData: `@use "@/styles/variables" as *; @use "@/styles/mixins" as *; @use "@/styles/typography" as *;`,
    }

    return config
  },
}

export default config
