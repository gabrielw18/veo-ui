import { VeoPortalStatusRow } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoPortalStatusRow> = {
  title: 'Product/PortalStatusRow',
  component: VeoPortalStatusRow,
  argTypes: {
    status: { control: 'select', options: ['active', 'error', 'inactive', 'syncing'] },
  },
  args: {
    name:           'OLX Autos',
    slug:           'olx',
    status:         'active',
    activeListings: 12,
    lastSync:       'há 5 min',
  },
  decorators: [
    () => ({ template: '<div style="max-width: 600px; padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoPortalStatusRow>

export const Playground: Story = {}

export const AllStatuses: Story = {
  render: () => ({
    components: { VeoPortalStatusRow },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.75rem; max-width: 600px; padding: 1.5rem;">
        <VeoPortalStatusRow name="OLX Autos"     slug="olx"         status="active"   :active-listings="12" last-sync="há 5 min" />
        <VeoPortalStatusRow name="Webmotors"     slug="webmotors"   status="syncing"  :active-listings="8"  last-sync="Sincronizando..." />
        <VeoPortalStatusRow name="iCarros"       slug="icarros"     status="error"    :active-listings="0"  error-message="Token expirado. Reconecte a conta." />
        <VeoPortalStatusRow name="Mercado Livre" slug="mercadolivre" status="inactive" :active-listings="0" />
      </div>
    `,
  }),
}
