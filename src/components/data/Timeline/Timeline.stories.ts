import { VeoTimeline } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoTimeline> = {
  title: 'Data/Timeline',
  component: VeoTimeline,
  argTypes: {
    items:   { control: 'object' },
    loading: { control: 'boolean' },
  },
  args: {
    items: [
      {
        id:          '1',
        title:       'Lead criado',
        description: 'João Silva entrou em contato pelo site',
        time:        '2 horas atrás',
        icon:        'UserPlus',
        variant:     'info',
      },
      {
        id:          '2',
        title:       'Proposta enviada',
        description: 'Proposta de R$ 85.000 enviada por e-mail',
        time:        'Hoje às 10:30',
        icon:        'DocumentText',
        variant:     'success',
      },
      {
        id:          '3',
        title:       'Seguimento agendado',
        description: 'Ligação marcada para amanhã às 14h',
        time:        'Ontem às 16:45',
        icon:        'Calendar',
        variant:     'warning',
      },
      {
        id:          '4',
        title:       'Tentativa de contato falhou',
        description: 'Nenhuma resposta após 3 tentativas',
        time:        '3 dias atrás',
        icon:        'PhoneCross',
        variant:     'error',
      },
    ],
  },
  decorators: [
    () => ({ template: '<div style="max-width:400px;padding:1.5rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoTimeline>

export const Playground: Story = {}

export const Loading: Story = {
  args: { loading: true },
}
