import { VeoButton } from '@/components/primitives/Button'

import { VeoPopover } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoPopover> = {
  title: 'Layout/Popover',
  component: VeoPopover,
  argTypes: {
    placement:           {
      control: 'select',
      options: ['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'left', 'right'],
    },
    offset:              { control: 'number' },
    closeOnClickOutside: { control: 'boolean' },
    disabled:            { control: 'boolean' },
    teleport:            { control: 'boolean' },
  },
  args: {
    placement:           'bottom',
    offset:              8,
    closeOnClickOutside: true,
    disabled:            false,
    teleport:            true,
  },
  decorators: [
    () => ({ template: '<div style="display:flex;align-items:center;justify-content:center;min-height:300px;padding:4rem"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoPopover>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoPopover, VeoButton },
    setup: () => ({ args }),
    template: `
      <VeoPopover v-bind="args">
        <VeoButton variant="secondary" label="Abrir popover" trailing-icon="AltArrowDown" />
        <template #content>
          <div style="display:flex;flex-direction:column;gap:8px;max-width:240px">
            <p style="font-weight:600;margin:0;font-size:0.875rem">Detalhes do item</p>
            <p style="margin:0;font-size:0.875rem;color:var(--veo-text-muted)">
              Use este popover para exibir informações adicionais sem sair da página.
            </p>
            <VeoButton variant="primary" size="sm" label="Confirmar" style="margin-top:4px" />
          </div>
        </template>
      </VeoPopover>
    `,
  }),
}

export const AllPlacements: Story = {
  render: () => ({
    components: { VeoPopover, VeoButton },
    template: `
      <div style="display:grid;grid-template-columns:repeat(2,auto);gap:4rem;padding:5rem;place-items:center">
        <VeoPopover placement="top">
          <VeoButton variant="secondary" label="Top" />
          <template #content><p style="margin:0;font-size:0.875rem">Popover top</p></template>
        </VeoPopover>
        <VeoPopover placement="bottom">
          <VeoButton variant="secondary" label="Bottom" />
          <template #content><p style="margin:0;font-size:0.875rem">Popover bottom</p></template>
        </VeoPopover>
        <VeoPopover placement="bottom-start">
          <VeoButton variant="secondary" label="Bottom start" />
          <template #content><p style="margin:0;font-size:0.875rem">Popover bottom-start</p></template>
        </VeoPopover>
        <VeoPopover placement="bottom-end">
          <VeoButton variant="secondary" label="Bottom end" />
          <template #content><p style="margin:0;font-size:0.875rem">Popover bottom-end</p></template>
        </VeoPopover>
        <VeoPopover placement="left">
          <VeoButton variant="secondary" label="Left" />
          <template #content><p style="margin:0;font-size:0.875rem">Popover left</p></template>
        </VeoPopover>
        <VeoPopover placement="right">
          <VeoButton variant="secondary" label="Right" />
          <template #content><p style="margin:0;font-size:0.875rem">Popover right</p></template>
        </VeoPopover>
      </div>
    `,
  }),
}

/** Reproduz o clip clássico: overflow no wrapper + menu na última linha. */
export const InsideOverflow: Story = {
  render: () => ({
    components: { VeoPopover, VeoButton },
    template: `
      <div style="max-height:160px;overflow:auto;border:1px solid var(--veo-border-default);border-radius:8px;padding:8px;width:280px">
        <div v-for="n in 6" :key="n" style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid var(--veo-border-default)">
          <span style="font-size:0.875rem">Linha {{ n }}</span>
          <VeoPopover placement="bottom-end">
            <VeoButton variant="ghost" size="sm" label="⋯" />
            <template #content>
              <div style="display:flex;flex-direction:column;gap:4px;min-width:10rem">
                <button type="button" style="all:unset;padding:6px 8px;cursor:pointer;font-size:0.8125rem">Bloquear</button>
                <button type="button" style="all:unset;padding:6px 8px;cursor:pointer;font-size:0.8125rem">Permissões</button>
                <button type="button" style="all:unset;padding:6px 8px;cursor:pointer;font-size:0.8125rem;color:var(--veo-status-error)">Excluir</button>
              </div>
            </template>
          </VeoPopover>
        </div>
      </div>
    `,
  }),
}
