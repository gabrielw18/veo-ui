import { ref } from 'vue'

import { VeoButton } from '@/components/primitives/Button'

import { VeoDrawer } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoDrawer> = {
  title: 'Layout/Drawer',
  component: VeoDrawer,

  parameters: {
    docs: {
      description: {
        component: 'Slide-in panel from any edge. Supports 4 placements, 4 sizes, focus trap, and ESC to close.',
      },
    },
  },

  argTypes: {
    title:             { control: 'text' },
    caption:           { control: 'text' },
    placement:         { control: 'select', options: ['right', 'left', 'bottom', 'top'] },
    size:              { control: 'radio', options: ['sm', 'md', 'lg', 'full'] },
    hideClose:         { control: 'boolean' },
    noCloseOnBackdrop: { control: 'boolean' },
    noCloseOnEsc:      { control: 'boolean' },
    loading:           { control: 'boolean' },
  },

  args: {
    title:     'Painel lateral',
    caption:   'Descrição opcional',
    placement: 'right',
    size:      'md',
  },
}

export default meta

type Story = StoryObj<typeof VeoDrawer>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoDrawer, VeoButton },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: `
      <div>
        <VeoButton label="Abrir Drawer" @click="open = true" />
        <VeoDrawer v-bind="args" v-model="open">
          <p style="margin: 0; color: var(--veo-text-secondary);">Conteúdo do drawer vai aqui.</p>
          <template #footer>
            <VeoButton label="Cancelar" variant="secondary" @click="open = false" />
            <VeoButton label="Salvar" @click="open = false" />
          </template>
        </VeoDrawer>
      </div>
    `,
  }),
}

export const Loading: Story = {
  args: {
    title:   'Processando',
    caption: 'Aguarde enquanto concluímos a operação.',
  },
  render: (args) => ({
    components: { VeoDrawer, VeoButton },
    setup() {
      const open = ref(false)
      const busy = ref(true)
      function openDrawer() {
        busy.value = true
        open.value = true
      }
      function finish() {
        busy.value = false
      }
      return { args, open, busy, openDrawer, finish }
    },
    template: `
      <div>
        <VeoButton label="Abrir drawer loading" @click="openDrawer" />
        <VeoDrawer v-bind="args" v-model="open" :loading="busy">
          <p style="margin: 0; color: var(--veo-text-secondary);">O overlay bloqueia interação até <code>loading</code> ser falso.</p>
          <template #footer>
            <VeoButton label="Fechar" variant="secondary" :disabled="busy" @click="open = false" />
            <VeoButton label="Simular fim" variant="secondary" @click="finish" />
          </template>
        </VeoDrawer>
      </div>
    `,
  }),
}

export const AllPlacements: Story = {
  render: () => ({
    components: { VeoDrawer, VeoButton },
    setup() {
      const placement = ref<string>('right')
      const open = ref(false)
      const placements = ['right', 'left', 'bottom', 'top']
      function openPlacement(p: string) { placement.value = p; open.value = true }
      return { placement, open, placements, openPlacement }
    },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <VeoButton v-for="p in placements" :key="p" :label="p" variant="secondary" @click="openPlacement(p)" />
        <VeoDrawer v-model="open" :placement="placement" title="Drawer" size="sm">
          <p style="margin: 0; color: var(--veo-text-secondary);">Conteúdo aqui.</p>
          <template #footer>
            <VeoButton label="Fechar" variant="secondary" @click="open = false" />
          </template>
        </VeoDrawer>
      </div>
    `,
  }),
}
