import { VeoListingCard } from '@/components/patterns/ListingCard'
import { VeoCarousel, VeoCarouselSlide } from '@/components/ui/Carousel'

import './ProductCarousel.stories.scss'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const products = [
  {
    id: '1',
    title: 'Analytics suite',
    price: 'US$ 129',
    status: 'active' as const,
    image: 'https://picsum.photos/seed/veo-product-1/480/320',
    detailLines: [{ label: 'Plan', value: 'Monthly' }, { value: '24 seats' }],
  },
  {
    id: '2',
    title: 'CRM workspace',
    price: 'US$ 249',
    status: 'pending' as const,
    image: 'https://picsum.photos/seed/veo-product-2/480/320',
    detailLines: [{ label: 'Plan', value: 'Annual' }, { value: '12 seats' }],
  },
  {
    id: '3',
    title: 'Ops dashboard',
    price: 'US$ 189',
    status: 'active' as const,
    image: 'https://picsum.photos/seed/veo-product-3/480/320',
    detailLines: [{ label: 'Plan', value: 'Monthly' }, { value: '8 seats' }],
  },
  {
    id: '4',
    title: 'Support hub',
    price: 'US$ 99',
    status: 'draft' as const,
    image: 'https://picsum.photos/seed/veo-product-4/480/320',
    detailLines: [{ label: 'Plan', value: 'Trial' }, { value: '5 seats' }],
  },
  {
    id: '5',
    title: 'Billing portal',
    price: 'US$ 79',
    status: 'active' as const,
    image: 'https://picsum.photos/seed/veo-product-5/480/320',
    detailLines: [{ label: 'Plan', value: 'Monthly' }, { value: '3 seats' }],
  },
]

const meta: Meta = {
  title: 'Recipes/ProductCarousel',
  parameters: {
    docs: {
      description: {
        story: 'Recipe: VeoCarousel with auto-width slides and VeoListingCard for product rails.',
      },
    },
  },
  decorators: [
    () => ({ template: '<div style="max-width:920px;padding:1.5rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj

export const FeaturedListings: Story = {
  render: () => ({
    components: { VeoCarousel, VeoCarouselSlide, VeoListingCard },
    setup() {
      return { products }
    },
    template: `
      <section>
        <header style="margin-bottom:var(--veo-space-4)">
          <h2 style="margin:0;font-size:var(--veo-font-size-lg);color:var(--veo-text-primary)">Featured listings</h2>
          <p style="margin:var(--veo-space-1) 0 0;font-size:var(--veo-font-size-sm);color:var(--veo-text-muted)">
            Horizontal product rail with peek of the next card.
          </p>
        </header>

        <VeoCarousel
          class="product-carousel"
          align="start"
          :loop="false"
          show-arrows
          gap="var(--veo-space-4)"
          aria-label="Featured listings carousel"
        >
          <VeoCarouselSlide
            v-for="item in products"
            :key="item.id"
            size="auto"
          >
            <div class="product-carousel__slide">
              <VeoListingCard
                :id="item.id"
                :title="item.title"
                :price="item.price"
                :status="item.status"
                :image="item.image"
                :detail-lines="item.detailLines"
              />
            </div>
          </VeoCarouselSlide>
        </VeoCarousel>
      </section>
    `,
  }),
}
