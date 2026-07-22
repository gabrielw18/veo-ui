import { ref } from 'vue'

import { DEFAULT_TOOLS } from './schema'

import { VeoRichText } from '.'

import type { RichTextTool } from './RichText.types'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

const meta: Meta<typeof VeoRichText> = {
  title: 'Forms/RichText',
  component: VeoRichText,
  argTypes: {
    label:           { control: 'text' },
    placeholder:     { control: 'text' },
    rows:            { control: 'number' },
    state:           { control: 'select', options: ['default', 'error', 'success'] },
    disabled:        { control: 'boolean' },
    readonly:        { control: 'boolean' },
    allowSourceView: { control: 'boolean' },
    helperText:      { control: 'text' },
    showHelperText:  { control: 'boolean' },
  },
  args: {
    label:       'Descrição',
    placeholder: 'Descreva o conteúdo com objetivos e restrições.',
    rows:        6,
  },
  decorators: [
    () => ({ template: '<div style="max-width: 600px; padding: 1rem;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof VeoRichText>

// Conjunto que uma tela de conteúdo textual completo tende a precisar: texto,
// listas e tabela — o mesmo repertório usado como referência de "conjunto
// rico" em consumidores deste componente.
const TEXT_LISTS_TABLE: RichTextTool[] = [
  'bold', 'italic', 'underline', 'strike',
  'heading2', 'heading3',
  'bulletList', 'orderedList', 'blockquote',
  'table', 'clearFormatting',
]

export const Default: Story = {
  args: { tools: DEFAULT_TOOLS },
  render: (args) => ({
    components: { VeoRichText },
    setup() { const v = ref('<p>Comece a escrever...</p>'); return { args, v } },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}

export const TextAndListsAndTable: Story = {
  args: { tools: TEXT_LISTS_TABLE, label: 'Conteúdo' },
  render: (args) => ({
    components: { VeoRichText },
    setup() {
      const v = ref('<h2>Título</h2><p>Um parágrafo com <strong>negrito</strong> e uma lista:</p><ul><li>Item um</li><li>Item dois</li></ul>')
      return { args, v }
    },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}

export const MinimalTools: Story = {
  args: { tools: ['bold', 'italic'], label: 'Nota curta' },
  render: (args) => ({
    components: { VeoRichText },
    setup() { const v = ref('<p>Só negrito e itálico aqui.</p>'); return { args, v } },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}

export const WithSourceView: Story = {
  args: { tools: TEXT_LISTS_TABLE, allowSourceView: true, label: 'Conteúdo' },
  render: (args) => ({
    components: { VeoRichText },
    setup() {
      const v = ref('<h2>Título</h2><p>Alterne entre visual e código HTML usando o botão acima do editor.</p>')
      return { args, v }
    },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}

// Demonstração viva da garantia do componente: o schema é o que decide o que
// sobrevive, não a barra de ferramentas. Colar (ou já chegar com) `<div
// style>`, `<span class>`, `<script>` e `<a>` — nada disso está em `tools` —
// resulta em texto puro no editor visual; alternar para o modo HTML mostra
// que o markup indesejado nunca chegou a existir no schema.
export const PastingDirtyHtml: Story = {
  args: { tools: ['bold', 'italic', 'heading2'], allowSourceView: true, label: 'Conteúdo colado' },
  render: (args) => ({
    components: { VeoRichText },
    setup() {
      const v = ref(
        '<div style="color:red;background:yellow">'
        + '<span class="marcador">Texto com estilo em linha</span>'
        + '</div>'
        + '<h2>Título permitido</h2>'
        + '<p>Um parágrafo com <strong>negrito</strong> e um '
        + '<a href="https://example.com" onclick="alert(1)">link</a> que não está nas ferramentas.</p>'
        + '<script>alert("isso nunca roda")</script>',
      )
      return { args, v }
    },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}

export const Disabled: Story = {
  args: { tools: DEFAULT_TOOLS, disabled: true },
  render: (args) => ({
    components: { VeoRichText },
    setup() { const v = ref('<p>Conteúdo desabilitado, sem edição.</p>'); return { args, v } },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}

export const Readonly: Story = {
  args: { tools: DEFAULT_TOOLS, readonly: true },
  render: (args) => ({
    components: { VeoRichText },
    setup() { const v = ref('<p>Conteúdo somente leitura.</p>'); return { args, v } },
    template: `<VeoRichText v-bind="args" v-model="v" />`,
  }),
}
