import { ref } from 'vue'

import { VeoThemeCard } from '.'

import type { Meta } from '@storybook/vue3-vite'

const meta: Meta = {
  title:      'Patterns/ThemeCard',
  decorators: [
    () => ({ template: '<div style="padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta

export const Playground = {
  render: () => ({
    components: { VeoThemeCard },
    setup() {
      const selected = ref('ocean')
      return { selected }
    },
    template: `
      <div style="width: 160px">
        <VeoThemeCard
          id="ocean"
          name="Ocean (default)"
          description="Balanced contrast for dashboards"
          primary-color="#2F6FED"
          accent-color="#0096AA"
          :selected="selected === 'ocean'"
          @select="selected = 'ocean'"
        />
      </div>
    `,
  }),
}

export const AllThemes = {
  render: () => ({
    components: { VeoThemeCard },
    setup() {
      const selected = ref('ocean')
      const themes = [
        { id: 'ocean',   name: 'Ocean',    primaryColor: '#2F6FED', accentColor: '#0096AA' },
        { id: 'forest',  name: 'Forest',   primaryColor: '#16A34A', accentColor: '#059669' },
        { id: 'sunrise', name: 'Sunrise',  primaryColor: '#F05A28', accentColor: '#D97706' },
        { id: 'violet',  name: 'Violet',   primaryColor: '#7C3AED', accentColor: '#DB2777' },
        { id: 'midnight', name: 'Midnight', primaryColor: '#0D1A36', accentColor: '#2F6FED', description: 'High contrast' },
        { id: 'locked', name: 'Coral',    primaryColor: '#F43F5E', accentColor: '#FB7185', description: 'Coming soon' },
      ]
      return { selected, themes }
    },
    template: `
      <div style="display: grid; grid-template-columns: repeat(3, 160px); gap: 1rem;">
        <VeoThemeCard
          v-for="t in themes"
          :key="t.id"
          :id="t.id"
          :name="t.name"
          :description="t.description"
          :primary-color="t.primaryColor"
          :accent-color="t.accentColor"
          :selected="selected === t.id"
          :locked="t.id === 'locked'"
          @select="selected = $event"
        />
      </div>
    `,
  }),
}
