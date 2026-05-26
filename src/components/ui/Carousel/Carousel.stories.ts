import { ref } from 'vue'

import { VeoCarousel, VeoCarouselSlide } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const slides = [
  { id: 1, src: 'https://picsum.photos/seed/veo-carousel-1/960/540', alt: 'Gallery item 1' },
  { id: 2, src: 'https://picsum.photos/seed/veo-carousel-2/960/540', alt: 'Gallery item 2' },
  { id: 3, src: 'https://picsum.photos/seed/veo-carousel-3/960/540', alt: 'Gallery item 3' },
  { id: 4, src: 'https://picsum.photos/seed/veo-carousel-4/960/540', alt: 'Gallery item 4' },
]

const meta: Meta<typeof VeoCarousel> = {
  title:       'UI/Carousel',
  component:   VeoCarousel,
  decorators: [
    () => ({ template: '<div style="max-width:720px;width:100%"><story /></div>' }),
  ],
  argTypes: {
    loop:          { control: 'boolean' },
    showArrows:    { control: 'boolean' },
    showDots:      { control: 'boolean' },
    autoplay:      { control: 'boolean' },
    autoplayDelay: { control: 'number' },
    effect:        { control: 'select', options: ['slide', 'fade'] },
    align:         { control: 'select', options: ['start', 'center', 'end'] },
    dragFree:      { control: 'boolean' },
  },
  args: {
    loop:       true,
    showArrows: true,
    showDots:   true,
    autoplay:   false,
    effect:     'slide',
    ariaLabel:  'Image carousel',
  },
}

export default meta
type Story = StoryObj<typeof VeoCarousel>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoCarousel, VeoCarouselSlide },
    setup() {
      const index = ref(0)
      return { args, index, slides }
    },
    template: `
      <VeoCarousel v-bind="args" v-model="index">
        <VeoCarouselSlide v-for="slide in slides" :key="slide.id">
          <img
            :src="slide.src"
            :alt="slide.alt"
            style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--veo-radius-md)"
          />
        </VeoCarouselSlide>
      </VeoCarousel>
    `,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoCarousel, VeoCarouselSlide },
    setup() {
      return { slides }
    },
    template: `
      <div style="display:flex;flex-direction:column;gap:2rem">
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">With arrows and dots</p>
          <VeoCarousel show-arrows show-dots loop aria-label="Carousel with controls">
            <VeoCarouselSlide v-for="slide in slides" :key="'a-' + slide.id">
              <img :src="slide.src" :alt="slide.alt" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover" />
            </VeoCarouselSlide>
          </VeoCarousel>
        </section>
        <section>
          <p style="margin:0 0 0.75rem;font-size:13px;color:var(--veo-text-muted)">No loop — arrows disable at edges</p>
          <VeoCarousel :loop="false" show-arrows aria-label="Carousel without loop">
            <VeoCarouselSlide v-for="slide in slides.slice(0, 3)" :key="'b-' + slide.id">
              <img :src="slide.src" :alt="slide.alt" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover" />
            </VeoCarouselSlide>
          </VeoCarousel>
        </section>
      </div>
    `,
  }),
}

export const FadeAutoplay: Story = {
  decorators: [
    () => ({ template: '<div style="max-width:960px;width:100%"><story /></div>' }),
  ],
  render: () => ({
    components: { VeoCarousel, VeoCarouselSlide },
    setup() {
      return { slides }
    },
    template: `
      <VeoCarousel
        effect="fade"
        autoplay
        :autoplay-delay="3500"
        loop
        show-dots
        :show-arrows="false"
        aria-label="Hero carousel"
      >
        <VeoCarouselSlide v-for="slide in slides" :key="'fade-' + slide.id">
          <img
            :src="slide.src"
            :alt="slide.alt"
            style="display:block;width:100%;aspect-ratio:21/9;object-fit:cover"
          />
        </VeoCarouselSlide>
      </VeoCarousel>
    `,
  }),
}

export const ResponsiveBreakpoints: Story = {
  decorators: [
    () => ({ template: '<div style="max-width:960px;width:100%"><story /></div>' }),
  ],
  render: () => ({
    components: { VeoCarousel, VeoCarouselSlide },
    setup() {
      const cards = slides.map((slide, i) => ({
        ...slide,
        title: `Item ${i + 1}`,
      }))
      const breakpoints = {
        '(min-width: 640px)':  { slidesToScroll: 2 as const },
        '(min-width: 1024px)': { slidesToScroll: 3 as const },
      }
      return { cards, breakpoints }
    },
    template: `
      <div>
        <p style="margin:0 0 var(--veo-space-3);font-size:var(--veo-font-size-sm);color:var(--veo-text-muted)">
          Resize the viewport: 1 slide on mobile, 2 from 640px, 3 from 1024px.
        </p>
        <VeoCarousel
          align="start"
          :loop="false"
          :slides-to-scroll="1"
          :breakpoints="breakpoints"
          show-arrows
          gap="var(--veo-space-4)"
          aria-label="Responsive carousel"
        >
          <VeoCarouselSlide
            v-for="card in cards"
            :key="card.id"
            size="auto"
          >
            <article
              style="
                width:100%;
                min-width:200px;
                max-width:280px;
                border:1px solid var(--veo-border-default);
                border-radius:var(--veo-radius-md);
                overflow:hidden;
                background:var(--veo-bg-surface);
              "
            >
              <img :src="card.src" :alt="card.alt" style="display:block;width:100%;height:120px;object-fit:cover" />
              <div style="padding:var(--veo-space-3)">
                <p style="margin:0;font-weight:600;font-size:14px;color:var(--veo-text-primary)">{{ card.title }}</p>
              </div>
            </article>
          </VeoCarouselSlide>
        </VeoCarousel>
      </div>
    `,
  }),
}

export const AutoWidthSlides: Story = {
  render: () => ({
    components: { VeoCarousel, VeoCarouselSlide },
    setup() {
      const cards = slides.map((slide, i) => ({
        ...slide,
        title: `Item ${i + 1}`,
        price: `US$ ${(i + 1) * 49}`,
      }))
      return { cards }
    },
    template: `
      <VeoCarousel
        align="start"
        :loop="false"
        show-arrows
        gap="var(--veo-space-4)"
        aria-label="Product list carousel"
      >
        <VeoCarouselSlide
          v-for="card in cards"
          :key="card.id"
          size="auto"
        >
          <article
            style="
              width:240px;
              border:1px solid var(--veo-border-default);
              border-radius:var(--veo-radius-md);
              overflow:hidden;
              background:var(--veo-bg-surface);
            "
          >
            <img :src="card.src" :alt="card.alt" style="display:block;width:100%;height:144px;object-fit:cover" />
            <div style="padding:var(--veo-space-3)">
              <p style="margin:0 0 var(--veo-space-1);font-weight:600;font-size:14px;color:var(--veo-text-primary)">{{ card.title }}</p>
              <p style="margin:0;font-size:18px;font-weight:800;color:var(--veo-brand-default)">{{ card.price }}</p>
            </div>
          </article>
        </VeoCarouselSlide>
      </VeoCarousel>
    `,
  }),
}

