import { VeoButton } from '@/components/primitives/Button'
import { useToast } from '@/composables/useToast'

import { VeoToast } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoToast> = {
  title: 'Layout/Toast',
  component: VeoToast,

  parameters: {
    docs: {
      description: {
        component: 'Global notification provider. Mount `<VeoToast>` once in your app root, then use the `useToast()` composable to trigger notifications from anywhere.',
      },
    },
  },

  argTypes: {
    placement: {
      control: 'select',
      options: ['top-right', 'top-left', 'top-center', 'bottom-right', 'bottom-left', 'bottom-center'],
    },
  },

  args: { placement: 'top-right' },
}

export default meta

type Story = StoryObj<typeof VeoToast>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoToast, VeoButton },
    setup() {
      const { info, success, warning, error } = useToast()
      return { args, info, success, warning, error }
    },
    template: `
      <div>
        <VeoToast v-bind="args" />
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <VeoButton label="Info"    variant="secondary" @click="info('Informação', 'Mensagem de info')" />
          <VeoButton label="Success" variant="secondary" @click="success('Sucesso!', 'Operação concluída')" />
          <VeoButton label="Warning" variant="secondary" @click="warning('Atenção', 'Verifique os dados')" />
          <VeoButton label="Error"   variant="danger"    @click="error('Erro', 'Algo deu errado')" />
        </div>
      </div>
    `,
  }),
}
