import { VeoDataList } from '.'

import type { DataListItem } from './DataList.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const vehicleData: DataListItem[] = [
  { label: 'Marca',        value: 'Toyota' },
  { label: 'Modelo',       value: 'Corolla XEi 2.0' },
  { label: 'Ano',          value: '2022' },
  { label: 'Quilometragem', value: '34.500 km' },
  { label: 'Câmbio',       value: 'Automático' },
  { label: 'Combustível',  value: 'Flex' },
  { label: 'Cor',          value: 'Branco Pérola' },
  { label: 'Placa',        value: 'ABC-1D23' },
]

const meta: Meta<typeof VeoDataList> = {
  title: 'Data/DataList',
  component: VeoDataList,
  argTypes: {
    columns: { control: 'radio', options: [1, 2, 3] },
    loading: { control: 'boolean' },
  },
  args: { items: vehicleData, columns: 2 },
  decorators: [
    () => ({ template: '<div style="max-width:560px;padding:1.5rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoDataList>

export const Playground: Story = {}

export const SingleColumn: Story = {
  args: { columns: 1 },
}

export const ThreeColumns: Story = {
  args: { columns: 3 },
}

export const Loading: Story = {
  args: { loading: true },
}
