import { VeoStepper } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoStepper> = {
  title:     'UI/Stepper',
  component: VeoStepper,

  parameters: {
    docs: {
      description: {
        component: 'Numbered horizontal steps for wizards. Steps before the active one are marked as done.',
      },
    },
  },

  argTypes: {
    steps:  { control: 'object' },
    active: { control: 'number' },
  },

  args: {
    steps: [
      { label: 'Credenciais', description: 'Informe suas chaves de API' },
      { label: 'Autorizar', description: 'Conceda acesso ao Integra' },
      { label: 'Verificar escopos', description: 'Confirme as permissões' },
    ],
    active: 1,
  },

  decorators: [
    () => ({ template: '<div style="max-width:640px;padding:1rem"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoStepper>

export const Playground: Story = {}

export const Concluido: Story = {
  args: {
    active: 3,
  },
}
