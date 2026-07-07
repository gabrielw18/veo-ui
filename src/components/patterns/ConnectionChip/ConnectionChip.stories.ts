import { VeoConnectionChip } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoConnectionChip> = {
  title:     'Patterns/ConnectionChip',
  component: VeoConnectionChip,

  parameters: {
    docs: {
      description: {
        component: 'Compact pill showing a platform connection and its status dot. Used in store cards and connection lists.',
      },
    },
  },

  argTypes: {
    status:       { control: 'select', options: ['ok', 'error', 'warning'] },
    label:        { control: 'text' },
    missingScope: { control: 'boolean' },
    scopeHint:    { control: 'text' },
  },

  args: {
    label:        'Bling',
    status:       'ok',
    missingScope: false,
    scopeHint:    '',
  },
}

export default meta
type Story = StoryObj<typeof VeoConnectionChip>

export const Ok: Story = {}

export const Reconectar: Story = {
  args: {
    label:  'Bling',
    status: 'error',
  },
}

export const EscopoFaltando: Story = {
  args: {
    label:        'Shopify',
    status:       'warning',
    missingScope: true,
    scopeHint:    'write_products ausente',
  },
}

export const AllStatuses: Story = {
  render: () => ({
    components: { VeoConnectionChip },
    template: `
      <div style="display: flex; gap: 0.5rem; align-items: center;">
        <VeoConnectionChip label="Bling"   status="ok" />
        <VeoConnectionChip label="Bling"   status="error" />
        <VeoConnectionChip label="Shopify" status="warning" :missing-scope="true" scope-hint="write_products ausente" />
      </div>
    `,
  }),
}
