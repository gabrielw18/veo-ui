import { ref } from 'vue'

import { VeoDatePicker } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoDatePicker> = {
  title: 'Forms/DatePicker',
  component: VeoDatePicker,

  parameters: {
    docs: {
      description: {
        component:
          'Date picker with custom trigger (no native browser calendar icon). '
          + 'Time is disabled by default; pass `enable-time` for date + time selection. '
          + 'Includes a mobile-friendly overlay calendar.',
      },
    },
  },

  decorators: [
    () => ({ template: '<div style="width: 280px;"><story /></div>' }),
  ],

  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
    format: { control: 'text' },
    range: { control: 'boolean' },
    enableTime: { control: 'boolean' },
    timeOnly: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    disabled: { control: 'boolean' },
    showHelperText: { control: 'boolean' },
  },

  args: {
    state: 'default',
    label: 'Date',
    placeholder: 'dd/mm/aaaa',
    helperText: 'Helper text',
    format: 'dd/MM/yyyy',
    range: false,
    enableTime: false,
    disabled: false,
    showHelperText: true,
  },
}

export default meta

type Story = StoryObj<typeof VeoDatePicker>

export const Playground: Story = {}

export const AllStates: Story = {
  render: () => ({
    components: { VeoDatePicker },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem; width: 280px;">
        <VeoDatePicker
          label="Date"
          placeholder="dd/mm/aaaa"
          helper-text="Helper text"
          state="default"
        />
        <VeoDatePicker
          label="Date"
          placeholder="dd/mm/aaaa"
          helper-text="Invalid date"
          state="error"
        />
        <VeoDatePicker
          label="Date"
          placeholder="dd/mm/aaaa"
          helper-text="Date confirmed"
          state="success"
        />
        <VeoDatePicker
          label="Date"
          placeholder="dd/mm/aaaa"
          helper-text="Helper text"
          :disabled="true"
        />
      </div>
    `,
  }),
}

export const WithRange: Story = {
  render: () => ({
    components: { VeoDatePicker },
    setup() {
      const range = ref<Date[] | null>(null)
      return { range }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoDatePicker
          v-model="range"
          label="Period"
          placeholder="Start – End"
          :range="true"
          helper-text="Select start and end dates"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue: {{ range }}
        </p>
      </div>
    `,
  }),
}

export const WithDateTime: Story = {
  render: () => ({
    components: { VeoDatePicker },
    setup() {
      const dateTime = ref<Date | null>(null)
      return { dateTime }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoDatePicker
          v-model="dateTime"
          label="Date and time"
          placeholder="dd/mm/aaaa hh:mm"
          :enable-time="true"
          helper-text="Time picker enabled via enable-time"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue: {{ dateTime }}
        </p>
      </div>
    `,
  }),
}

export const TimeOnly: Story = {
  render: () => ({
    components: { VeoDatePicker },
    setup() {
      const time = ref<Date | null>(null)
      return { time }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoDatePicker
          v-model="time"
          label="Time"
          placeholder="hh:mm"
          :time-only="true"
          helper-text="Time-only mode via time-only prop"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue: {{ time }}
        </p>
      </div>
    `,
  }),
}

export const FilterByDueDate: Story = {
  render: () => ({
    components: { VeoDatePicker },
    setup() {
      const range = ref<Date[] | null>(null)
      const today = new Date()
      const minDate = new Date(today.getFullYear(), today.getMonth() - 1, 1)
      const maxDate = new Date(today.getFullYear(), today.getMonth() + 2, 0)
      return { range, minDate, maxDate }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoDatePicker
          v-model="range"
          label="Due date range"
          placeholder="Start – End"
          :range="true"
          :min-date="minDate"
          :max-date="maxDate"
          helper-text="Filter items by due date within the allowed window"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue: {{ range }}
        </p>
      </div>
    `,
  }),
}

export const WithMinMax: Story = {
  render: () => ({
    components: { VeoDatePicker },
    setup() {
      const date = ref<Date | null>(null)
      const today = new Date()
      const minDate = new Date(today.getFullYear(), today.getMonth(), today.getDate())
      const maxDate = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate())
      return { date, minDate, maxDate }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <VeoDatePicker
          v-model="date"
          label="Within 30 days"
          placeholder="dd/mm/aaaa"
          :min-date="minDate"
          :max-date="maxDate"
          helper-text="Only dates in the next month"
        />
        <p style="margin: 0; font-size: 12px; color: var(--veo-text-muted);">
          modelValue: {{ date }}
        </p>
      </div>
    `,
  }),
}
