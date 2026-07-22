import { ref } from 'vue'

import { expect, fireEvent, userEvent, within, waitFor } from 'storybook/test'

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
  // A saída do editor precisa PARECER com o que é: sob o preflight do Tailwind
  // (carregado pelo `globals.scss` deste repo), lista e tabela vêm zeradas.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const list = canvasElement.querySelector('.tiptap ul')
    expect(list).not.toBeNull()
    const listStyle = getComputedStyle(list as Element)
    expect(listStyle.listStyleType).toBe('disc')
    expect(parseFloat(listStyle.paddingLeft)).toBeGreaterThan(0)

    await userEvent.click(canvas.getByRole('button', { name: 'Tabela' }))
    const cell = await waitFor(() => {
      const el = canvasElement.querySelector('.tiptap td')
      expect(el).not.toBeNull()
      return el as Element
    })
    const cellStyle = getComputedStyle(cell)
    expect(parseFloat(cellStyle.borderTopWidth)).toBeGreaterThan(0)
    expect(parseFloat(cellStyle.paddingTop)).toBeGreaterThan(0)

    // `aria-pressed` só onde alterna: `clearFormatting` é ação, não alternador.
    expect(canvas.getByRole('button', { name: 'Negrito' })).toHaveAttribute('aria-pressed')
    expect(canvas.getByRole('button', { name: 'Limpar formatação' })).not.toHaveAttribute('aria-pressed')
    // `role="toolbar"` com nome acessível vindo do locale.
    expect(canvas.getByRole('toolbar', { name: 'Ferramentas de formatação' })).toBeInTheDocument()
  },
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // I1: nenhum id repetido — o id pertence ao editável de verdade (`.tiptap`),
    // não ao wrapper do `EditorContent`.
    const ids = [...canvasElement.querySelectorAll('[id]')].map(el => el.id)
    expect(ids).toEqual([...new Set(ids)])
    expect(canvasElement.querySelector('.tiptap')?.id).toBeTruthy()

    // I2: no modo código o campo é o `<textarea>` — e ele tem nome acessível.
    await userEvent.click(canvas.getByRole('button', { name: 'Ver HTML' }))
    const textarea = await canvas.findByRole('textbox', { name: 'Conteúdo' })
    expect(textarea.tagName).toBe('TEXTAREA')

    // …e o clique no rótulo foca o textarea, não o container do editor morto.
    ;(textarea as HTMLTextAreaElement).blur()
    await userEvent.click(canvas.getByText('Conteúdo'))
    expect(document.activeElement).toBe(textarea)
  },
}

// Demonstração viva da garantia do componente: o schema é o que decide o que
// sobrevive, não a barra de ferramentas. `<div style>`, `<span class>`,
// `<script>` e `<a>` — nada disso está em `tools` — não existem no editor
// visual. O valor abaixo do editor mostra o `modelValue` de verdade: ele chega
// sujo (a montagem NÃO reescreve o valor de ninguém) e passa a ser o HTML
// conformado ao schema assim que o usuário vai do modo código para o visual —
// depois do aviso, que é a escolha informada dele.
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
    template: `
      <VeoRichText v-bind="args" v-model="v" />
      <pre data-testid="model-value" style="margin-top:1rem;white-space:pre-wrap;word-break:break-all;font-size:12px;">{{ v }}</pre>
    `,
  }),
  // Prova executada da conformação: o `modelValue` chega sujo, sobrevive intacto
  // à montagem, e sai conformado ao schema depois que o usuário vai ao visual.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const value = () => canvas.getByTestId('model-value').textContent ?? ''

    // 1. Montagem NÃO reescreve nada: o valor original está lá, byte a byte.
    expect(value()).toContain('<div style="color:red;background:yellow">')
    expect(value()).toContain('<script>')

    // 2. Modo código → modo visual (a escolha avisada do usuário).
    await userEvent.click(canvas.getByRole('button', { name: 'Ver HTML' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Ver editor' }))

    // 3. O `modelValue` agora é o HTML do schema: sem div/span/script/a.
    await waitFor(() => {
      expect(value()).not.toContain('<div')
      expect(value()).not.toContain('<span')
      expect(value()).not.toContain('<script')
      expect(value()).not.toContain('<a ')
    })
    // …e o que ESTÁ em `tools` sobreviveu.
    expect(value()).toContain('<h2>Título permitido</h2>')
    expect(value()).toContain('<strong>negrito</strong>')

    // 4. O aviso apareceu e nomeou o que saiu…
    const warning = canvas.getByText(/div/)
    expect(warning.textContent).toContain('span')

    // …e some quando deixa de valer: à primeira edição o conteúdo já é o do
    // schema, então o aviso não descreve mais nada.
    await userEvent.click(canvasElement.querySelector('.tiptap') as HTMLElement)
    await userEvent.keyboard('x')
    await waitFor(() => { expect(warning.isConnected).toBe(false) })
  },
}

// `tools` mudando depois de montado: o schema é recriado junto com a barra, e o
// conteúdo é reprocessado pelas extensões novas. Tirar `bulletList` da lista
// converte a lista existente em parágrafos; devolvê-lo faz o botão voltar a
// funcionar de verdade (antes, o botão novo não fazia nada).
export const ToolsChangingAtRuntime: Story = {
  args: { label: 'Conteúdo' },
  render: (args) => ({
    components: { VeoRichText },
    setup() {
      const withList: RichTextTool[] = ['bold', 'italic', 'bulletList']
      const withoutList: RichTextTool[] = ['bold', 'italic']
      const tools = ref<RichTextTool[]>(withList)
      const v = ref('<p>Antes da lista</p><ul><li>Item um</li><li>Item dois</li></ul>')
      const toggle = () => {
        tools.value = tools.value.includes('bulletList') ? withoutList : withList
      }
      return { args, tools, v, toggle }
    },
    template: `
      <button type="button" data-testid="toggle-tools" style="margin-bottom:0.5rem;" @click="toggle()">Alternar lista nas ferramentas</button>
      <VeoRichText v-bind="args" :tools="tools" v-model="v" />
      <pre data-testid="model-value" style="margin-top:1rem;white-space:pre-wrap;word-break:break-all;font-size:12px;">{{ v }}</pre>
    `,
  }),
  // Prova executada de que o SCHEMA acompanha `tools` em runtime (e não só a
  // barra): tirar `bulletList` some com o botão E converte a lista existente.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const value = () => canvas.getByTestId('model-value').textContent ?? ''

    expect(canvas.getByRole('button', { name: 'Lista com marcadores' })).toBeInTheDocument()
    expect(value()).toContain('<ul>')

    await userEvent.click(canvas.getByTestId('toggle-tools'))

    await waitFor(() => {
      expect(canvas.queryByRole('button', { name: 'Lista com marcadores' })).toBeNull()
      // Schema novo aplicado ao conteúdo: a lista deixou de existir…
      expect(value()).not.toContain('<ul>')
    })
    // …e o texto foi preservado, não perdido.
    expect(value()).toContain('Item um')
    expect(value()).toContain('Antes da lista')

    // De volta: o botão reaparece e agora FUNCIONA (schema recriado com ele).
    await userEvent.click(canvas.getByTestId('toggle-tools'))
    const listButton = await canvas.findByRole('button', { name: 'Lista com marcadores' })
    await userEvent.click(listButton)
    await waitFor(() => { expect(value()).toContain('<ul>') })
  },
}

// Mesma troca de `tools` do teste anterior, mas com o usuário NO MODO CÓDIGO
// no momento em que ela acontece. A regra do produto — conformar ao schema só
// no modo visual, e só avisado — não pode vazar por essa porta: a instância do
// editor por baixo é recriada (schema e barra seguem juntos, para quando o
// usuário voltar ao visual), mas o `<textarea>` que está na tela é o rascunho
// dele, e ninguém reescreve rascunho de usuário em silêncio.
export const ToolsChangingInSourceMode: Story = {
  args: { label: 'Conteúdo', allowSourceView: true },
  render: (args) => ({
    components: { VeoRichText },
    setup() {
      const withList: RichTextTool[] = ['bold', 'italic', 'bulletList']
      const withoutList: RichTextTool[] = ['bold', 'italic']
      const tools = ref<RichTextTool[]>(withList)
      const v = ref('<p>Conteúdo inicial</p>')
      const toggle = () => {
        tools.value = tools.value.includes('bulletList') ? withoutList : withList
      }
      return { args, tools, v, toggle }
    },
    template: `
      <button type="button" data-testid="toggle-tools" style="margin-bottom:0.5rem;" @click="toggle()">Alternar lista nas ferramentas</button>
      <VeoRichText v-bind="args" :tools="tools" v-model="v" />
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const RASCUNHO = '<p>a</p><ul><li>rascunho do usuario</li></ul>'

    // 1. Vai ao modo código…
    await userEvent.click(canvas.getByRole('button', { name: 'Ver HTML' }))
    const textarea = await canvas.findByRole('textbox', { name: 'Conteúdo' })

    // …e o usuário digita algo que o editor visual atual não produziria assim
    // (o `<ul>` está fora de ordem/estrutura de um HTML gerado pelo TipTap) —
    // o ponto é que isto é o BUFFER do usuário, não o HTML de um editor.
    await fireEvent.input(textarea, { target: { value: RASCUNHO } })
    await waitFor(() => { expect((textarea as HTMLTextAreaElement).value).toBe(RASCUNHO) })

    // 2. O consumidor troca `tools` por baixo — em qualquer outro momento isto
    // recriaria o editor e reprocessaria o conteúdo pelo schema novo.
    await userEvent.click(canvas.getByTestId('toggle-tools'))

    // 3. No modo código isto NÃO pode tocar o que está na tela: nem reescrever
    // para o HTML conformado, nem para nenhum outro valor — e sem faixa de
    // aviso nenhuma (essa regra só vale para a ida ao modo visual).
    await waitFor(() => {
      expect((textarea as HTMLTextAreaElement).value).toBe(RASCUNHO)
    })
    expect(canvasElement.querySelector('.veo-rich-text__warning')).toBeNull()
    // …e continua no modo código: o botão ainda oferece ir ao editor, não voltou
    // sozinho para o visual.
    expect(canvas.getByRole('button', { name: 'Ver editor' })).toBeInTheDocument()
  },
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
