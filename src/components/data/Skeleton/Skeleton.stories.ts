import { VeoSkeleton } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoSkeleton> = {
  title: 'Data/Skeleton',
  component: VeoSkeleton,
  argTypes: {
    variant:  { control: 'select', options: ['text', 'rect', 'circle', 'avatar'] },
    width:    { control: 'text' },
    height:   { control: 'text' },
    lines:    { control: 'number' },
    animated: { control: 'boolean' },
  },
  args: { variant: 'rect', animated: true },
  decorators: [
    () => ({ template: '<div style="max-width: 400px; padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoSkeleton>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { VeoSkeleton },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem; max-width: 320px;">
        <div>
          <p style="font-size:11px;color:#5A6A8A;margin:0 0 8px">rect</p>
          <VeoSkeleton variant="rect" height="80" />
        </div>
        <div>
          <p style="font-size:11px;color:#5A6A8A;margin:0 0 8px">text (3 linhas)</p>
          <VeoSkeleton variant="text" :lines="3" height="14" />
        </div>
        <div>
          <p style="font-size:11px;color:#5A6A8A;margin:0 0 8px">circle</p>
          <VeoSkeleton variant="circle" width="40" height="40" />
        </div>
        <div>
          <p style="font-size:11px;color:#5A6A8A;margin:0 0 8px">card simulado</p>
          <div style="display:flex;gap:12px;align-items:center">
            <VeoSkeleton variant="circle" width="40" height="40" />
            <div style="flex:1">
              <VeoSkeleton variant="text" height="14" style="margin-bottom:6px" />
              <VeoSkeleton variant="text" height="12" width="60%" />
            </div>
          </div>
        </div>
      </div>
    `,
  }),
}
