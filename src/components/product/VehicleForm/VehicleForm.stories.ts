import { VeoVehicleForm } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoVehicleForm> = {
  title: 'Product/VehicleForm',
  component: VeoVehicleForm,
  decorators: [
    () => ({ template: '<div style="max-width: 640px; padding: 1.5rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoVehicleForm>

export const Playground: Story = {}

export const WithInitialData: Story = {
  args: {
    initialData: {
      brand:        'Toyota',
      model:        'Corolla XEi 2.0',
      year:         '2022',
      color:        'Branco Pérola',
      plate:        'ABC-1D23',
      transmission: 'Automático',
      fuel:         'Flex',
      km:           '34500',
      price:        '148900',
      description:  'Veículo em excelente estado, único dono, IPVA pago.',
    },
  },
}

export const Loading: Story = {
  args: { loading: true },
}
