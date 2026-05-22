import { VeoAreaChart, VeoBarChart, VeoLineChart } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']

const meta: Meta<typeof VeoBarChart> = {
  title:       'Data/Chart',
  component:   VeoBarChart,
  tags:          ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Gráficos de barras, linha e área com cores lidas de `--veo-chart-color-*`, `--veo-chart-grid` e `--veo-chart-text`. Instale as dependências opcionais de gráficos no app consumidor.',
      },
    },
  },
}

export default meta

type BarStory = StoryObj<typeof VeoBarChart>
type LineStory = StoryObj<typeof VeoLineChart>
type AreaStory = StoryObj<typeof VeoAreaChart>

export const BarDefault: BarStory = {
  render: (args) => ({
    components: { VeoBarChart },
    setup() {
      return { args }
    },
    template: '<VeoBarChart v-bind="args" />',
  }),
  args: {
    labels:   months,
    height:   280,
    datasets: [
      {
        label:           'Série A',
        data:            [12, 19, 8, 15, 22, 9],
        borderWidth:     1,
      },
      {
        label:           'Série B',
        data:            [8, 12, 16, 10, 14, 20],
        borderWidth:     1,
      },
    ],
  },
}

export const LineDefault: LineStory = {
  render: (args) => ({
    components: { VeoLineChart },
    setup() {
      return { args }
    },
    template: '<VeoLineChart v-bind="args" />',
  }),
  args: {
    labels:   months,
    height:   280,
    datasets: [
      {
        label:       'Tendência',
        data:        [4, 8, 6, 12, 10, 16],
        borderWidth: 2,
      },
    ],
  },
}

export const AreaDefault: AreaStory = {
  render: (args) => ({
    components: { VeoAreaChart },
    setup() {
      return { args }
    },
    template: '<VeoAreaChart v-bind="args" />',
  }),
  args: {
    labels:   months,
    height:   280,
    datasets: [
      {
        label:       'Volume',
        data:        [20, 24, 18, 30, 28, 35],
        borderWidth: 2,
      },
    ],
  },
}
