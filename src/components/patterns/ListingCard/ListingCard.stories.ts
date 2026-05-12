import { VeoListingCard } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoListingCard> = {
  title:       'Patterns/ListingCard',
  component:   VeoListingCard,
  argTypes:    {
    status: { control: 'select', options: ['active', 'pending', 'draft', 'archived'] },
  },
  args: {
    id:          '1',
    title:       'Enterprise subscription',
    price:       'US$ 499',
    status:      'active',
    selected:    false,
    loading:     false,
    image:       undefined,
    detailLines: [
      { label: 'Plan', value: 'Annual' },
      { label: 'Seats', value: '24' },
      { label: 'Renewal', value: 'Aug 12' },
    ],
  },
  decorators: [
    () => ({ template: '<div style="max-width:280px;padding:1rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoListingCard>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoListingCard },
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem;padding:1rem">
        <VeoListingCard id="1" title="Analytics suite" price="US$ 129"
          status="active"
          image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop"
          :detail-lines="[{ value: 'SKU · AN-1024' }, { value: 'Updated today' }]" />
        <VeoListingCard id="2" title="CRM workspace" price="US$ 249"
          status="pending"
          :detail-lines="[{ label: 'Region', value: 'EU' }, { label: 'Tier', value: 'Pro' }]" />
        <VeoListingCard id="3" title="Draft bundle"
          status="draft"
          :detail-lines="[{ value: 'No image' }]" />
        <VeoListingCard id="4" title="Legacy bundle"
          status="archived"
          price="US$ 79"
          :detail-lines="[{ value: 'Sunset Dec 2026' }]"
          selected />
      </div>
    `,
  }),
}
