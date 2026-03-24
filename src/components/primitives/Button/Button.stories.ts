import { VeoButton } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoButton> = {
  title: 'Primitives/Button',
  component: VeoButton,

  parameters: {
    docs: {
      description: {
        component:
          'Primary action element. Variants: primary (brand), secondary (accent), ghost, danger, link. Sizes sm/md/lg; icons use VeoIcon (Linear, inherit text color). Renders as `<button>`, `<a>`, or `<router-link>`.',
      },
    },
  },

  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger', 'link'],
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    label:        { control: 'text' },
    leadingIcon:  { control: 'text' },
    trailingIcon: { control: 'text' },
    disabled:     { control: 'boolean' },
    loading:      { control: 'boolean' },
    block:        { control: 'boolean' },
  },

  args: {
    variant: 'primary',
    size:    'md',
    label:   'Botão',
  },
}

export default meta

type Story = StoryObj<typeof VeoButton>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoButton },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
        <VeoButton variant="primary"   label="Primary" />
        <VeoButton variant="secondary" label="Secondary" />
        <VeoButton variant="ghost"     label="Ghost" />
        <VeoButton variant="danger"    label="Danger" />
        <VeoButton variant="link"      label="Link" />
      </div>
    `,
  }),
}

export const AllSizes: Story = {
  render: () => ({
    components: { VeoButton },
    template: `
      <div style="display: flex; gap: 0.75rem; align-items: center;">
        <VeoButton size="sm" label="Small" />
        <VeoButton size="md" label="Medium" />
        <VeoButton size="lg" label="Large" />
      </div>
    `,
  }),
}

export const AllSizesWithIcons: Story = {
  render: () => ({
    components: { VeoButton },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
        <VeoButton size="sm" label="Small" leading-icon="AddCircle" />
        <VeoButton size="md" label="Medium" leading-icon="AddCircle" />
        <VeoButton size="lg" label="Large" leading-icon="AddCircle" />
      </div>
    `,
  }),
}

export const WithIcons: Story = {
  render: () => ({
    components: { VeoButton },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
        <VeoButton label="Adicionar" leading-icon="AddCircle" />
        <VeoButton label="Exportar"  trailing-icon="ArrowRight" variant="secondary" />
        <VeoButton leading-icon="Home" size="md" />
        <VeoButton leading-icon="Settings" variant="ghost" />
      </div>
    `,
  }),
}

export const States: Story = {
  render: () => ({
    components: { VeoButton },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
        <VeoButton label="Loading"  loading />
        <VeoButton label="Disabled" disabled />
        <VeoButton label="Loading secondary" loading variant="secondary" />
        <VeoButton label="Block" block style="max-width: 240px;" />
      </div>
    `,
  }),
}
