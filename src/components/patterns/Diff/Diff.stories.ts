import { ref } from 'vue'

import { VeoDiff } from '.'

import type { DiffField } from './Diff.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoDiff> = {
  title:     'Patterns/Diff',
  component: VeoDiff,

  parameters: {
    docs: {
      description: {
        component: 'Two-column before→after comparison. Supports read-only text/numeric diffs and an editable "proposed" side.',
      },
    },
  },

  argTypes: {
    fields:   { control: 'object' },
    editable: { control: 'boolean' },
    values:   { control: 'object' },
  },

  decorators: [
    () => ({ template: '<div style="max-width:720px;padding:1rem"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj<typeof VeoDiff>

const textFields: DiffField[] = [
  {
    key:    'title',
    label:  'Título',
    before: 'Tênis esportivo masculino',
    after:  'Tênis esportivo masculino leve para corrida',
  },
  {
    key:    'description',
    label:  'Descrição',
    before: 'Tênis confortável para o dia a dia.',
    after:  'Tênis leve e confortável, ideal para corrida e uso diário, com solado amortecido.',
  },
  {
    key:    'tags',
    label:  'Tags',
    before: 'tenis, esportivo',
    after:  'tenis, esportivo, corrida, masculino',
  },
]

const numericFields: DiffField[] = [
  {
    key:    'length',
    label:  'Comprimento (cm)',
    before: 12,
    after:  30,
  },
  {
    key:    'weight',
    label:  'Peso (g)',
    before: 800,
    after:  750,
  },
]

export const Texto: Story = {
  args: {
    fields: textFields,
  },
}

export const Numerico: Story = {
  args: {
    fields: numericFields,
  },
}

export const Editavel: Story = {
  render: () => ({
    components: { VeoDiff },
    setup() {
      const values = ref<Record<string, string>>({
        title:       'Tênis esportivo masculino leve para corrida',
        description: 'Tênis leve e confortável, ideal para corrida e uso diário, com solado amortecido.',
        tags:        'tenis, esportivo, corrida, masculino',
      })

      const fields: DiffField[] = [
        {
          key:    'title',
          label:  'Título',
          before: 'Tênis esportivo masculino',
          after:  'Tênis esportivo masculino leve para corrida',
        },
        {
          key:    'description',
          label:  'Descrição',
          before: 'Tênis confortável para o dia a dia.',
          after:  'Tênis leve e confortável, ideal para corrida e uso diário, com solado amortecido.',
          input:  'textarea',
        },
        {
          key:    'tags',
          label:  'Tags',
          before: 'tenis, esportivo',
          after:  'tenis, esportivo, corrida, masculino',
        },
      ]

      return { fields, values }
    },
    template: `
      <VeoDiff :fields="fields" editable v-model:values="values" />
    `,
  }),
}
