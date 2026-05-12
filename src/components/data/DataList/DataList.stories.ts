import { VeoDataList } from '.'

import type { DataListItem } from './DataList.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const sampleData: DataListItem[] = [
  { label: 'Workspace', value: 'Acme Analytics' },
  { label: 'Owner',       value: 'Jordan Lee' },
  { label: 'Plan',        value: 'Enterprise' },
  { label: 'Seats',       value: '50 licensed · 42 active' },
  { label: 'Created',     value: 'Jan 18, 2025' },
  { label: 'Region',      value: 'EU (Frankfurt)' },
  { label: 'Billing',     value: 'Annual · invoiced' },
  { label: 'SSO',         value: 'Okta · enforced' },
]

const meta: Meta<typeof VeoDataList> = {
  title:      'Data/DataList',
  component:  VeoDataList,
  argTypes:   {
    columns: { control: 'radio', options: [1, 2, 3] },
    loading: { control: 'boolean' },
  },
  args:       { items: sampleData, columns: 2 },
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
