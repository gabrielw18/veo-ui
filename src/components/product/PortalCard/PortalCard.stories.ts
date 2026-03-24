import { PortalCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof PortalCard> = {
  title: 'Product/PortalCard',
  component: PortalCard,
  argTypes: {
    status: { control: 'select', options: ['active', 'error', 'inactive'] },
    slug:   { control: 'select', options: ['olx', 'webmotors', 'icarros', 'mercadolivre'] },
  },
  args: {
    name:           'OLX Autos',
    slug:           'olx',
    status:         'active',
    activeListings: 23,
    lastSync:       'Há 5 min',
  },
  decorators: [
    () => ({ template: '<div style="max-width: 360px; padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof PortalCard>

export const Playground: Story = {}

export const AllStatuses: Story = {
  render: () => ({
    components: { PortalCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px; padding: 1.5rem;">
        <PortalCard name="OLX Autos"    slug="olx"          status="active"   :active-listings="23" last-sync="Há 5 min" />
        <PortalCard name="Webmotors"    slug="webmotors"    status="error"    :active-listings="18" last-sync="Há 2h" />
        <PortalCard name="iCarros"      slug="icarros"      status="inactive" :active-listings="0" />
        <PortalCard name="MercadoLivre" slug="mercadolivre" status="active"   :active-listings="31" last-sync="Há 1 min" />
      </div>
    `,
  }),
}
