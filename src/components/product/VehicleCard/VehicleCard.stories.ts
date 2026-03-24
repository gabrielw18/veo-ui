import { VehicleCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VehicleCard> = {
  title: 'Product/VehicleCard',
  component: VehicleCard,
  argTypes: {
    status:       { control: 'select', options: ['published', 'pending', 'draft', 'sold'] },
    transmission: { control: 'select', options: ['Manual', 'Automático', 'CVT'] },
    selected:     { control: 'boolean' },
  },
  args: {
    id:           '1',
    name:         'Toyota Corolla XEi 2.0 Flex',
    year:         2022,
    km:           34500,
    price:        148900,
    transmission: 'Automático',
    status:       'published',
    portals:      3,
  },
  decorators: [
    () => ({ template: '<div style="padding: 1.5rem;"><div style="width: 280px;"><story /></div></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VehicleCard>

export const Playground: Story = {}

export const AllStatuses: Story = {
  render: () => ({
    components: { VehicleCard },
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, 280px); gap: 1rem; padding: 1.5rem;">
        <VehicleCard id="1" name="Corolla XEi" :year="2022" :km="34500" :price="148900"
          transmission="Automático" status="published" :portals="3" />
        <VehicleCard id="2" name="Civic Touring" :year="2021" :km="52000" :price="129900"
          transmission="Automático" status="pending" :portals="1" />
        <VehicleCard id="3" name="HB20 Comfort" :year="2023" :km="8000" :price="79900"
          transmission="Manual" status="draft" :portals="0" />
        <VehicleCard id="4" name="Onix Plus LT" :year="2020" :km="68000" :price="69900"
          transmission="Manual" status="sold" :portals="0" />
      </div>
    `,
  }),
}
