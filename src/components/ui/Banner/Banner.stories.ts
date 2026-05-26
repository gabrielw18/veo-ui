import { VeoBanner } from '.'

import type { BannerSlide } from './Banner.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const slides: BannerSlide[] = [
  {
    id: 1,
    title: 'Welcome to our store',
    description: 'Discover amazing products at great prices',
    backgroundColor: '#FF5555',
  },
  {
    id: 2,
    title: 'Summer Sale',
    description: 'Up to 50% off on selected items',
    backgroundColor: '#2F6FED',
  },
  {
    id: 3,
    title: 'New Collection',
    description: 'Check out our latest arrivals',
    backgroundColor: '#16A34A',
  },
  {
    id: 4,
    title: 'Free Shipping',
    description: 'On orders over $50',
    backgroundColor: '#D97706',
  },
  {
    id: 5,
    title: 'Premium Quality',
    description: 'Best products, guaranteed satisfaction',
    backgroundColor: '#9333EA',
  },
]

const meta: Meta<typeof VeoBanner> = {
  title: 'UI/Banner',
  component: VeoBanner,
  decorators: [
    () => ({ template: '<div style="max-width:1200px;width:100%"><story /></div>' }),
  ],
  argTypes: {
    textAlign: {
      control: 'select',
      options: ['none', 'left', 'center', 'right'],
      description: 'Text alignment position',
    },
    height: {
      control: 'text',
      description: 'Banner height (CSS value)',
    },
    autoplay: {
      control: 'boolean',
      description: 'Enable autoplay',
    },
    autoplayDelay: {
      control: 'number',
      description: 'Autoplay delay in milliseconds',
    },
    loop: {
      control: 'boolean',
      description: 'Enable infinite loop',
    },
    showArrows: {
      control: 'boolean',
      description: 'Show navigation arrows',
    },
    showDots: {
      control: 'boolean',
      description: 'Show navigation dots',
    },
  },
  args: {
    slides,
    textAlign: 'center',
    height: '400px',
    autoplay: true,
    autoplayDelay: 5000,
    loop: true,
    showArrows: true,
    showDots: true,
  },
}

export default meta
type Story = StoryObj<typeof VeoBanner>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoBanner },
    setup() {
      return { args }
    },
    template: '<VeoBanner v-bind="args" />',
  }),
}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoBanner },
    setup() {
      return { slides }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:2rem">
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">Text centered</p>
          <VeoBanner :slides="slides" text-align="center" />
        </section>
        
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">Text left</p>
          <VeoBanner :slides="slides" text-align="left" />
        </section>
        
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">Text right</p>
          <VeoBanner :slides="slides" text-align="right" />
        </section>
        
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">No text</p>
          <VeoBanner :slides="slides" text-align="none" />
        </section>
        
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">No controls</p>
          <VeoBanner :slides="slides" text-align="center" :show-arrows="false" :show-dots="false" />
        </section>
      </div>
    `,
  }),
}
