import { VeoPageHeader } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoPageHeader> = {
  title: 'Patterns/PageHeader',
  component: VeoPageHeader,
  args: {
    eyebrow: 'Gestão',
    title: 'Bom dia, Revenda Mota',
    caption: 'Quarta-feira, 4 de março de 2026 · Tudo funcionando normalmente',
  },
}

export default meta
type Story = StoryObj<typeof VeoPageHeader>

export const Playground: Story = {}
