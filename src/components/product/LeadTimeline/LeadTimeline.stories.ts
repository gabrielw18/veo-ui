import { VeoLeadTimeline } from '.'

import type { LeadTimelineEvent } from './LeadTimeline.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const events: LeadTimelineEvent[] = [
  {
    id: '1',
    type: 'created',
    title: 'Lead recebido via OLX',
    description: 'Carlos Souza demonstrou interesse no Corolla XEi 2.0',
    time: 'hoje às 09:14',
  },
  {
    id: '2',
    type: 'message',
    title: 'Mensagem enviada',
    description: 'Olá Carlos! Vi seu interesse no Corolla. Posso ajudar com mais informações?',
    author: 'João Silva',
    time: 'hoje às 09:30',
  },
  {
    id: '3',
    type: 'call',
    title: 'Ligação realizada · 8 min',
    description: 'Discutiu condições de financiamento e agendou visita.',
    author: 'João Silva',
    time: 'hoje às 11:05',
  },
  {
    id: '4',
    type: 'visit',
    title: 'Visita agendada',
    description: 'Agendado para amanhã às 14h na loja.',
    author: 'João Silva',
    time: 'hoje às 11:20',
  },
  {
    id: '5',
    type: 'qualified',
    title: 'Lead qualificado',
    description: 'Confirmou interesse e aprovação de crédito.',
    author: 'João Silva',
    time: 'ontem às 15:45',
  },
]

const meta: Meta<typeof VeoLeadTimeline> = {
  title: 'Product/LeadTimeline',
  component: VeoLeadTimeline,
  args: { events },
  decorators: [
    () => ({ template: '<div style="max-width: 480px; padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoLeadTimeline>

export const Playground: Story = {}

export const Loading: Story = {
  args: { loading: true },
}
