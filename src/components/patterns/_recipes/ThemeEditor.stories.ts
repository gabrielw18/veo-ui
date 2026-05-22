import { ref } from 'vue'

import { VeoColorPicker } from '@/components/forms/ColorPicker'
import { VeoThemeCard } from '@/components/patterns/ThemeCard'
import { VeoButton } from '@/components/primitives/Button'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const presets = [
  '#2F6FED',
  '#2350C8',
  '#0096AA',
  '#16A34A',
  '#D97706',
  '#DC2626',
]

const meta: Meta = {
  title: 'Recipes/ThemeEditor',
  parameters: {
    docs: {
      description: {
        story: 'Composable recipe: VeoColorPicker + VeoThemeCard for theme customization without a domain-specific editor component.',
      },
    },
  },
  decorators: [
    () => ({ template: '<div style="max-width:560px;padding:1.5rem;background:var(--veo-bg-base)"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj

export const CustomTheme: Story = {
  render: () => ({
    components: { VeoColorPicker, VeoThemeCard, VeoButton },
    setup() {
      const primary = ref('#2F6FED')
      const accent = ref('#0096AA')
      const selectedPreset = ref<string | null>(null)

      function applyPreset(id: string, primaryColor: string, accentColor: string) {
        selectedPreset.value = id
        primary.value = primaryColor
        accent.value = accentColor
      }

      return { primary, accent, presets, selectedPreset, applyPreset }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:1.5rem">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
          <VeoThemeCard
            id="ocean"
            name="Ocean"
            description="Default brand palette"
            primary-color="#2F6FED"
            accent-color="#0096AA"
            :selected="selectedPreset === 'ocean'"
            @select="applyPreset('ocean', '#2F6FED', '#0096AA')"
          />
          <VeoThemeCard
            id="forest"
            name="Forest"
            description="Green accent palette"
            primary-color="#16A34A"
            accent-color="#D97706"
            :selected="selectedPreset === 'forest'"
            @select="applyPreset('forest', '#16A34A', '#D97706')"
          />
        </div>

        <VeoColorPicker
          v-model="primary"
          label="Primary color"
          :presets="presets"
          helper-text="Main brand color"
        />
        <VeoColorPicker
          v-model="accent"
          label="Accent color"
          :presets="presets"
          helper-text="Secondary highlight color"
        />

        <VeoThemeCard
          id="preview"
          name="Preview"
          description="Live preview of your selection"
          :primary-color="primary"
          :accent-color="accent"
          :selected="true"
        />

        <VeoButton label="Save theme" variant="primary" />
      </div>
    `,
  }),
}
