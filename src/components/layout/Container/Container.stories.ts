import { VeoCol } from '@/components/layout/Col'
import { VeoRow } from '@/components/layout/Row'

import { VeoContainer } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoContainer> = {
  title: 'Layout/Container',
  component: VeoContainer,

  parameters: {
    docs: {
      description: {
        component:
          'Limita largura máxima e centraliza o conteúdo. Padding é opcional (padrão none); no app use Tailwind ou tokens do projeto para espaçamento extra quando fizer sentido.',
      },
    },
    layout: 'fullscreen',
  },

  argTypes: {
    fluid: {
      control: 'boolean',
    },
    maxWidth: {
      control: 'select',
      options: ['full', 'sm', 'md', 'lg', 'xl', '2xl'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },

  args: {
    fluid:    false,
    maxWidth: 'xl',
    padding:  'none',
  },
}

export default meta

type Story = StoryObj<typeof VeoContainer>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoContainer, VeoRow, VeoCol },
    setup: () => ({ args }),
    template: `
      <div style="min-height: 100vh; background: var(--veo-bg-base); padding: 1rem;">
        <VeoContainer v-bind="args">
          <VeoRow>
            <VeoCol :span="12">
              <div style="padding: var(--veo-space-4); background: var(--veo-bg-surface); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default);">
                Conteúdo dentro do container
              </div>
            </VeoCol>
          </VeoRow>
        </VeoContainer>
      </div>
    `,
  }),
}
