import { VeoCol } from '@/components/layout/Col'
import { VeoContainer } from '@/components/layout/Container'
import { VeoRow } from '@/components/layout/Row'

import { VeoMain } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoMain> = {
  title: 'Layout/Main',
  component: VeoMain,

  parameters: {
    docs: {
      description: {
        component:
          'Área semântica &lt;main&gt; para o conteúdo principal (ex.: coluna ao lado do sidebar). Use flex:1 e min-height:0 para encaixar em layouts flex. Combine com VeoContainer e VeoRow/VeoCol no app.',
      },
    },
    layout: 'fullscreen',
  },

  argTypes: {
    background: {
      control: 'select',
      options: ['none', 'base', 'surface'],
    },
    scrollable: {
      control: 'boolean',
    },
  },

  args: {
    background: 'base',
    scrollable: false,
  },
}

export default meta

type Story = StoryObj<typeof VeoMain>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoMain, VeoContainer, VeoRow, VeoCol },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; min-height: 100vh; width: 100%;">
        <aside style="width: 260px; flex-shrink: 0; background: var(--veo-bg-surface); border-right: 1px solid var(--veo-border-default); padding: 1rem;">
          Sidebar (exemplo)
        </aside>
        <VeoMain v-bind="args" style="display: flex; flex-direction: column;">
          <VeoContainer max-width="full" padding="md">
            <VeoRow gap="md">
              <VeoCol :span="12">
                <div style="padding: var(--veo-space-4); background: var(--veo-bg-surface); border-radius: var(--veo-radius-md); border: 1px solid var(--veo-border-default);">
                  Conteúdo principal + container (como no esboço do Figma)
                </div>
              </VeoCol>
            </VeoRow>
          </VeoContainer>
        </VeoMain>
      </div>
    `,
  }),
}
