import { reactive } from 'vue'

import { VeoInput } from '@/components/forms/Input'
import { VeoSelect } from '@/components/forms/Select'
import { VeoTextarea } from '@/components/forms/Textarea'
import { VeoButton } from '@/components/primitives/Button'
import { VeoDivider } from '@/components/primitives/Divider'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta = {
  title:       'Recipes/SectionedForm',
  parameters: {
    docs: {
      description: {
        story: 'Composable recipe: build multi-section forms from primitives instead of shipping domain-specific forms in the package.',
      },
    },
  },
  decorators: [
    () => ({ template: '<div style="max-width:560px;padding:1.5rem;background:var(--veo-bg-base)"><story /></div>' }),
  ],
}

export default meta

type Story = StoryObj

export const OrganizationProfile: Story = {
  render: () => ({
    components: {
      VeoInput,
      VeoSelect,
      VeoTextarea,
      VeoButton,
      VeoDivider,
    },
    setup() {
      const form = reactive({
        displayName: '',
        slug:        '',
        region:      '',
        plan:        '',
        seats:       '',
        notes:       '',
      })
      const regionOptions = [
        { value: '', label: 'Select region…' },
        { value: 'us', label: 'United States' },
        { value: 'eu', label: 'European Union' },
        { value: 'br', label: 'Brazil' },
      ]
      const planOptions = [
        { value: '', label: 'Select plan…' },
        { value: 'starter', label: 'Starter' },
        { value: 'pro', label: 'Pro' },
        { value: 'enterprise', label: 'Enterprise' },
      ]
      return { form, regionOptions, planOptions }
    },
    template: `
      <form
        class="veo-recipe-sectioned-form"
        style="display:flex;flex-direction:column;gap:var(--veo-space-6);padding:var(--veo-space-6);background:var(--veo-bg-surface);border-radius:var(--veo-radius-md);border:1px solid var(--veo-border-default)"
        @submit.prevent
      >
        <section style="display:flex;flex-direction:column;gap:var(--veo-space-4)">
          <h3 style="margin:0;font-size:var(--veo-font-size-sm);font-weight:var(--veo-font-weight-semibold);color:var(--veo-text-secondary)">
            Organization
          </h3>
          <div style="display:grid;gap:var(--veo-space-3);grid-template-columns:repeat(2,1fr)">
            <VeoInput v-model="form.displayName" label="Display name" placeholder="Acme Inc." />
            <VeoInput v-model="form.slug" label="Workspace slug" placeholder="acme" />
          </div>
          <div style="display:grid;gap:var(--veo-space-3);grid-template-columns:repeat(2,1fr)">
            <VeoSelect v-model="form.region" label="Region" :options="regionOptions" />
            <VeoSelect v-model="form.plan" label="Plan" :options="planOptions" />
          </div>
        </section>

        <VeoDivider />

        <section style="display:flex;flex-direction:column;gap:var(--veo-space-4)">
          <h3 style="margin:0;font-size:var(--veo-font-size-sm);font-weight:var(--veo-font-weight-semibold);color:var(--veo-text-secondary)">
            Billing snapshot
          </h3>
          <div style="display:grid;gap:var(--veo-space-3);grid-template-columns:repeat(2,1fr)">
            <VeoInput v-model="form.seats" label="Seat target" placeholder="50" type="number" />
          </div>
        </section>

        <VeoDivider />

        <section style="display:flex;flex-direction:column;gap:var(--veo-space-4)">
          <h3 style="margin:0;font-size:var(--veo-font-size-sm);font-weight:var(--veo-font-weight-semibold);color:var(--veo-text-secondary)">
            Notes
          </h3>
          <VeoTextarea
            v-model="form.notes"
            label="Internal notes"
            placeholder="Add context for finance or security review…"
            :rows="4"
            :maxlength="1000"
            show-count
          />
        </section>

        <div style="display:flex;justify-content:flex-end;gap:var(--veo-space-2);padding-top:var(--veo-space-2)">
          <VeoButton variant="ghost" label="Cancel" type="button" />
          <VeoButton variant="primary" label="Save changes" type="submit" leading-icon="CheckCircle" />
        </div>
      </form>
    `,
  }),
}
