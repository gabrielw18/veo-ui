import { VeoCarousel, VeoCarouselSlide } from '@/components/ui/Carousel'

import './HeroSlider.stories.scss'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

interface HeroSlide {
  id: number
  src: string
  alt: string
  title: string
  subtitle: string
}

const heroSlides: HeroSlide[] = [
  {
    id:    1,
    src:   'https://picsum.photos/seed/veo-hero-1/1200/480',
    alt:   'Slide 1',
    title: 'Build faster with a unified workspace',
    subtitle: 'Ship dashboards, forms and data views from one design system.',
  },
  {
    id:    2,
    src:   'https://picsum.photos/seed/veo-hero-2/1200/480',
    alt:   'Slide 2',
    title: 'Consistent UI across every product surface',
    subtitle: 'Tokens, components and patterns that scale with your team.',
  },
  {
    id:    3,
    src:   'https://picsum.photos/seed/veo-hero-3/1200/480',
    alt:   'Slide 3',
    title: 'Accessible by default',
    subtitle: 'Keyboard, screen reader and motion preferences built in.',
  },
  {
    id:    4,
    src:   'https://picsum.photos/seed/veo-hero-4/1200/480',
    alt:   'Slide 4',
    title: 'Start with recipes, customize in your app',
    subtitle: 'Compose hero sections, galleries and product rails in minutes.',
  },
]

const meta: Meta = {
  title: 'Recipes/HeroSlider',
  parameters: {
    docs: {
      description: {
        story: 'Recipe: VeoCarousel with fade, autoplay and caption overlay for marketing hero sections.',
      },
    },
  },
  decorators: [
    () => ({ template: '<div style="width:100%;max-width:960px;padding:1.5rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { VeoCarousel, VeoCarouselSlide },
    setup() {
      return { heroSlides }
    },
    template: `
      <VeoCarousel
        class="hero-slider"
        effect="fade"
        autoplay
        :autoplay-delay="4500"
        loop
        show-dots
        :show-arrows="false"
        aria-label="Hero slider"
      >
        <VeoCarouselSlide v-for="slide in heroSlides" :key="slide.id">
          <div class="hero-slider__slide">
            <img :src="slide.src" :alt="slide.alt" class="hero-slider__image" />
            <div class="hero-slider__overlay" aria-hidden="true"></div>
            <div class="hero-slider__caption">
              <h2 class="hero-slider__title">{{ slide.title }}</h2>
              <p class="hero-slider__subtitle">{{ slide.subtitle }}</p>
            </div>
          </div>
        </VeoCarouselSlide>
      </VeoCarousel>
    `,
  }),
}
