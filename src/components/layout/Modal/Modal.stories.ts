import { ref } from 'vue'

import { VeoButton } from '@/components/primitives/Button'

import { VeoModal } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoModal> = {
  title: 'Layout/Modal',
  component: VeoModal,

  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Overlay dialog with focus trap, backdrop, ESC to close, and Teleport to body. Supports 5 sizes and optional header/footer slots.',
      },
      story: {
        inline: false,
        height: '360px',
      },
    },
  },

  decorators: [
    () => ({
      template: `
        <div style="min-height: 360px; width: 100%; padding: var(--veo-space-6); background: var(--veo-bg-base);">
          <story />
        </div>
      `,
    }),
  ],

  argTypes: {
    title:             { control: 'text' },
    caption:           { control: 'text' },
    size:              { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'] },
    hideHeader:        { control: 'boolean' },
    hideClose:         { control: 'boolean' },
    noCloseOnBackdrop: { control: 'boolean' },
    noCloseOnEsc:      { control: 'boolean' },
    scrollable:        { control: 'boolean' },
    loading:           { control: 'boolean' },
  },

  args: {
    title:   'Título do Modal',
    caption: 'Descrição opcional do conteúdo.',
    size:    'md',
  },
}

export default meta

type Story = StoryObj<typeof VeoModal>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoModal, VeoButton },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: `
      <div>
        <VeoButton label="Abrir Modal" @click="open = true" />
        <VeoModal v-bind="args" v-model="open">
          <p style="margin: 0; color: var(--veo-text-secondary);">Conteúdo do modal vai aqui.</p>
          <template #footer>
            <VeoButton label="Cancelar" variant="secondary" @click="open = false" />
            <VeoButton label="Confirmar" @click="open = false" />
          </template>
        </VeoModal>
      </div>
    `,
  }),
}

export const AllSizes: Story = {
  render: () => ({
    components: { VeoModal, VeoButton },
    setup() {
      const size  = ref<string>('md')
      const open  = ref(false)
      const sizes = ['sm', 'md', 'lg', 'xl']
      function openSize(s: string) { size.value = s; open.value = true }
      return { size, open, sizes, openSize }
    },
    template: `
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <VeoButton v-for="s in sizes" :key="s" :label="s.toUpperCase()" variant="secondary" @click="openSize(s)" />
        <VeoModal v-model="open" :size="size" title="Modal" caption="Testando tamanho">
          <p style="margin: 0; color: var(--veo-text-secondary);">Conteúdo aqui.</p>
          <template #footer>
            <VeoButton label="Fechar" variant="secondary" @click="open = false" />
          </template>
        </VeoModal>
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
    components: { VeoModal, VeoButton },
    setup() {
      const open = ref(false)
      const busy = ref(true)
      function openModal() {
        busy.value = true
        open.value = true
      }
      function finish() {
        busy.value = false
      }
      return { args, open, busy, openModal, finish }
    },
    template: `
      <div>
        <VeoButton label="Abrir modal loading" @click="openModal" />
        <VeoModal v-bind="args" v-model="open" :loading="busy">
          <p style="margin: 0; color: var(--veo-text-secondary);">O overlay bloqueia interação até <code>loading</code> ser falso.</p>
          <template #footer>
            <VeoButton label="Fechar" variant="secondary" :disabled="busy" @click="open = false" />
            <VeoButton label="Simular fim" variant="secondary" @click="finish" />
          </template>
        </VeoModal>
      </div>
    `,
  }),
}
