import { ref } from 'vue'

import { VeoMediaGallery } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const galleryItems = [
  { src: 'https://picsum.photos/seed/veo-gallery-1/800/800', alt: 'Gallery item 1' },
  { src: 'https://picsum.photos/seed/veo-gallery-2/800/800', alt: 'Gallery item 2' },
  { src: 'https://picsum.photos/seed/veo-gallery-3/800/800', alt: 'Gallery item 3' },
  { src: 'https://picsum.photos/seed/veo-gallery-4/800/800', alt: 'Gallery item 4' },
  { src: 'https://picsum.photos/seed/veo-gallery-5/800/800', alt: 'Gallery item 5' },
]

const manyItems = Array.from({ length: 10 }, (_, index) => ({
  src: `https://picsum.photos/seed/veo-gallery-many-${index + 1}/800/800`,
  alt: `Gallery item ${index + 1}`,
}))

const meta: Meta<typeof VeoMediaGallery> = {
  title:     'Patterns/MediaGallery',
  component: VeoMediaGallery,
  decorators: [
    () => ({ template: '<div style="max-width:560px;width:100%"><story /></div>' }),
  ],
  argTypes: {
    aspectRatio:    { control: 'select', options: ['1/1', '4/3', '16/9'] },
    thumbSize:      { control: 'select', options: ['sm', 'md'] },
    loop:           { control: 'boolean' },
    showMainArrows: { control: 'boolean' },
  },
  args: {
    items:       galleryItems,
    aspectRatio: '1/1',
    thumbSize:   'md',
    loop:        false,
  },
}

export default meta
type Story = StoryObj<typeof VeoMediaGallery>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoMediaGallery },
    setup() {
      const index = ref(0)
      return { args, index }
    },
    template: '<VeoMediaGallery v-bind="args" v-model="index" />',
  }),
}

export const ManyImages: Story = {
  args: { items: manyItems },
  render: (args) => ({
    components: { VeoMediaGallery },
    setup() {
      return { args }
    },
    template: '<VeoMediaGallery v-bind="args" />',
  }),
}

export const SingleImage: Story = {
  args: {
    items: [galleryItems[0]],
  },
}

export const WideAspect: Story = {
  args: {
    aspectRatio: '16/9',
    items: galleryItems.slice(0, 4).map((item, index) => ({
      ...item,
      src: `https://picsum.photos/seed/veo-gallery-wide-${index + 1}/960/540`,
    })),
  },
}
