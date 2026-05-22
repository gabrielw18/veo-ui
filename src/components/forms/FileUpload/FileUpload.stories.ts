import { ref } from 'vue'

import { VeoButton } from '@/components/primitives/Button'

import { VeoFileUpload } from '.'

import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoFileUpload> = {
  title: 'Forms/FileUpload',
  component: VeoFileUpload,

  decorators: [
    () => ({ template: '<div style="width: 480px;"><story /></div>' }),
  ],

  argTypes: {
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
    layout: {
      control: 'select',
      options: ['list', 'grid'],
    },
    multiple: { control: 'boolean' },
    showThumbs: { control: 'boolean' },
    showDropzoneActions: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showHelperText: { control: 'boolean' },
  },

  args: {
    label: 'Attachments',
    placeholder: 'Drag files here or click to browse',
    helperText: 'PNG, JPG or PDF up to 5 MB',
    state: 'default',
    accept: 'image/*,.pdf',
    multiple: true,
    maxFiles: 8,
    maxSize: 5 * 1024 * 1024,
    showThumbs: true,
    layout: 'list',
    showDropzoneActions: true,
    disabled: false,
    showHelperText: true,
  },
}

export default meta

type Story = StoryObj<typeof VeoFileUpload>

export const Playground: Story = {
  render: (args) => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { args, files }
    },
    template: `
      <VeoFileUpload v-bind="args" v-model="files" />
    `,
  }),
}

export const AllStates: Story = {
  render: () => ({
    components: { VeoFileUpload },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <VeoFileUpload
          label="Default"
          helper-text="Default state"
          state="default"
        />
        <VeoFileUpload
          label="Error"
          helper-text="Upload failed"
          state="error"
        />
        <VeoFileUpload
          label="Success"
          helper-text="Files ready"
          state="success"
        />
        <VeoFileUpload
          label="Disabled"
          helper-text="Upload unavailable"
          :disabled="true"
        />
      </div>
    `,
  }),
}

export const MultiUploadList: Story = {
  render: () => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Documents"
        accept="image/*,.pdf"
        :multiple="true"
        :max-files="5"
        layout="list"
        :show-thumbs="true"
        helper-text="Multi-upload with thumbnails in list layout"
      />
    `,
  }),
}

export const ThumbnailGrid: Story = {
  render: () => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Gallery"
        accept="image/*"
        :multiple="true"
        :max-files="8"
        layout="grid"
        :show-thumbs="true"
        placeholder="Drop images here"
        helper-text="Thumbnail grid with actions inside the dropzone"
      />
    `,
  }),
}

export const WithImages: Story = {
  render: () => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Images"
        accept="image/*"
        :max-files="4"
        layout="grid"
        helper-text="Up to 4 images"
      />
    `,
  }),
}

export const WithoutThumbs: Story = {
  render: () => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Files"
        accept="image/*,.pdf"
        :multiple="true"
        layout="grid"
        :show-thumbs="false"
        helper-text="Grid layout without image previews"
      />
    `,
  }),
}

export const SingleFile: Story = {
  render: () => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Cover image"
        accept="image/*"
        :multiple="false"
        :max-files="1"
        layout="grid"
        placeholder="Upload a single image"
        helper-text="One image only"
      />
    `,
  }),
}

export const WithLimits: Story = {
  render: () => ({
    components: { VeoFileUpload },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Documents"
        accept=".pdf,.doc,.docx"
        :max-files="2"
        :max-size="1024 * 1024"
        helper-text="Max 2 files, 1 MB each"
      />
    `,
  }),
}

export const CustomDropzoneActions: Story = {
  render: () => ({
    components: { VeoFileUpload, VeoButton },
    setup() {
      const files = ref<File[]>([])
      return { files }
    },
    template: `
      <VeoFileUpload
        v-model="files"
        label="Media library"
        accept="image/*"
        :multiple="true"
        layout="grid"
        :max-files="6"
        helper-text="Custom actions via dropzone-actions slot"
      >
        <template #dropzone-actions="{ browse, clearAll, canAddMore, hasFiles }">
          <VeoButton
            v-if="canAddMore"
            variant="secondary"
            size="sm"
            label="Browse"
            leading-icon="Upload"
            @click="browse"
          />
          <VeoButton
            v-if="hasFiles"
            variant="ghost"
            size="sm"
            label="Clear"
            leading-icon="TrashBinMinimalistic"
            @click="clearAll"
          />
        </template>
      </VeoFileUpload>
    `,
  }),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    helperText: 'Upload is disabled in this context',
  },
}
