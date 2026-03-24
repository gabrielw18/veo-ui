import { ref } from 'vue'

import { VeoAvatar } from '@/components/primitives/Avatar'
import { VeoMenuItem } from '@/components/ui/MenuItem'
import { VeoMenuSection } from '@/components/ui/MenuSection'

import { VeoSidebar } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoSidebar> = {
  title: 'Layout/Sidebar',
  component: VeoSidebar,
  argTypes: {
    collapsed: { control: 'boolean' },
  },
  args: {
    collapsed: false,
  },
  decorators: [
    () => ({ template: '<div style="height:600px;display:flex"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoSidebar>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoSidebar, VeoMenuItem, VeoMenuSection, VeoAvatar },
    setup() {
      const collapsed = ref(args.collapsed)
      return { args, collapsed }
    },
    template: `
      <VeoSidebar v-model:collapsed="collapsed">
        <template #logo>
          <span style="font-weight:700;font-size:1.125rem;white-space:nowrap;color:var(--veo-brand-default)">
            Autoveo
          </span>
        </template>

        <VeoMenuSection label="Principal" />
        <VeoMenuItem label="Dashboard"  icon="Home"     :active="true" />
        <VeoMenuItem label="Estoque"    icon="Car" />
        <VeoMenuItem label="Leads"      icon="Users" />
        <VeoMenuItem label="Portais"    icon="Wifi" />

        <VeoMenuSection label="Configurações" />
        <VeoMenuItem label="Integrações" icon="Plug" />
        <VeoMenuItem label="Usuários"    icon="UserCircle" />

        <template #footer>
          <div style="display:flex;align-items:center;gap:8px;overflow:hidden">
            <VeoAvatar initials="JS" :size="32" />
            <div style="min-width:0">
              <p style="margin:0;font-size:0.875rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">João Silva</p>
              <p style="margin:0;font-size:0.75rem;color:var(--veo-text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">joao@autoveo.com.br</p>
            </div>
          </div>
        </template>
      </VeoSidebar>
    `,
  }),
}

export const Collapsed: Story = {
  render: () => ({
    components: { VeoSidebar, VeoMenuItem, VeoMenuSection, VeoAvatar },
    setup() {
      const collapsed = ref(true)
      return { collapsed }
    },
    template: `
      <VeoSidebar v-model:collapsed="collapsed">
        <template #logo>
          <span style="font-weight:700;font-size:1.125rem;color:var(--veo-brand-default)">A</span>
        </template>

        <VeoMenuSection label="Principal" />
        <VeoMenuItem label="Dashboard"  icon="Home"     :active="true" />
        <VeoMenuItem label="Estoque"    icon="Car" />
        <VeoMenuItem label="Leads"      icon="Users" />
        <VeoMenuItem label="Portais"    icon="Wifi" />

        <template #footer>
          <VeoAvatar initials="JS" :size="32" />
        </template>
      </VeoSidebar>
    `,
  }),
}
