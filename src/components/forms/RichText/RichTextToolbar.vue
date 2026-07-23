<script setup lang="ts">
// `image` e `link` estão em `RichTextTool` (existem no schema, ver `schema.ts`)
// mas NÃO ganham botão nesta versão: os dois exigem entrada de URL (upload?
// modal? input inline?) — uma decisão de UX própria que ainda não foi tomada.
// Ausência de botão aqui não é esquecimento; é escopo desta task.
import { computed, ref, watch } from 'vue'

import { useVeoLocale } from '../../../locale'

import type { RichTextTool } from './RichText.types'
import type { Editor } from '@tiptap/vue-3'

const props = defineProps<{ editor: Editor, tools: RichTextTool[], disabled?: boolean }>()

const { t } = useVeoLocale()

// `useEditor` (RichText.vue) só atribui a instância uma vez, no mount — o
// TipTap não aciona a reatividade do Vue sozinho a cada transação (clique,
// digitação, movimento do cursor). Sem isto, `isActive()` só seria reavaliado
// quando ALGO MAIS no componente disparasse um novo render, e o botão ficaria
// "preso" no estado de quando montou ao mover o cursor sem clicar em nada.
// `version` é o gatilho manual: sobe a cada `transaction` do editor e é lido
// dentro do `computed` de `buttons` só para criar a dependência reativa.
const version = ref(0)

watch(() => props.editor, (editor, _previous, onCleanup) => {
  const bump = () => { version.value++ }
  editor.on('transaction', bump)
  onCleanup(() => editor.off('transaction', bump))
}, { immediate: true })

// Path data do Font Awesome Free (ícones: CC BY 4.0 · código: MIT), copiado
// verbatim e embutido AQUI DE PROPÓSITO — não é um esquecimento de migração
// para o `VeoIcon`. O `@solar-icons/vue` não tem ícones legíveis de editor de
// texto (tabela virava gráfico de barras, citação virava balão de chat, lista
// numerada virava "playlist"); a saída foi desenhar os ícones certos como SVG
// inline, sem adicionar dependência nova ao pacote. Cada ícone carrega o
// próprio `viewBox` porque o Font Awesome usa larguras diferentes por glifo
// (384/448/512/576) — não dá pra fixar um viewBox único para todos.
interface ToolIcon {
  viewBox: string
  path: string
}

interface ToolButton {
  tool: RichTextTool
  label: string
  /** Ícone SVG inline (Font Awesome, ver comentário acima). Ausente só para
   *  os níveis de heading — não existe um ícone universal de "H2"/"H3"/"H4";
   *  o rótulo "H2" é notação universal de nível, não depende de idioma como a
   *  inicial do rótulo localizado dependeria. */
  icon?: ToolIcon
  run: () => void
  active: () => boolean
  /** `true` = alterna um estado (negrito ligado/desligado) e por isso ganha
   *  `aria-pressed`. `false` = ação de uma vez só (inserir linha divisória,
   *  limpar formatação): `aria-pressed="false"` anunciaria "alternador
   *  desligado" para algo que não alterna, então o atributo é omitido. */
  toggle: boolean
}

const ALL: ToolButton[] = [
  { tool: 'bold', label: t('richText.bold'), icon: { viewBox: '0 0 384 512', path: 'M0 64C0 46.3 14.3 32 32 32l48 0 16 0 128 0c70.7 0 128 57.3 128 128c0 31.3-11.3 60.1-30 82.3c37.1 22.4 62 63.1 62 109.7c0 70.7-57.3 128-128 128L96 480l-16 0-48 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-160L48 96 32 96C14.3 96 0 81.7 0 64zM224 224c35.3 0 64-28.7 64-64s-28.7-64-64-64L112 96l0 128 112 0zM112 288l0 128 144 0c35.3 0 64-28.7 64-64s-28.7-64-64-64l-32 0-112 0z' }, run: () => props.editor.chain().focus().toggleBold().run(), active: () => props.editor.isActive('bold'), toggle: true },
  { tool: 'italic', label: t('richText.italic'), icon: { viewBox: '0 0 384 512', path: 'M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0L160 416l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0L224 96l-64 0c-17.7 0-32-14.3-32-32z' }, run: () => props.editor.chain().focus().toggleItalic().run(), active: () => props.editor.isActive('italic'), toggle: true },
  { tool: 'underline', label: t('richText.underline'), icon: { viewBox: '0 0 448 512', path: 'M16 64c0-17.7 14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 128c0 53 43 96 96 96s96-43 96-96l0-128-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 128c0 88.4-71.6 160-160 160s-160-71.6-160-160L64 96 48 96C30.3 96 16 81.7 16 64zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32z' }, run: () => props.editor.chain().focus().toggleUnderline().run(), active: () => props.editor.isActive('underline'), toggle: true },
  { tool: 'strike', label: t('richText.strike'), icon: { viewBox: '0 0 512 512', path: 'M161.3 144c3.2-17.2 14-30.1 33.7-38.6c21.1-9 51.8-12.3 88.6-6.5c11.9 1.9 48.8 9.1 60.1 12c17.1 4.5 34.6-5.6 39.2-22.7s-5.6-34.6-22.7-39.2c-14.3-3.8-53.6-11.4-66.6-13.4c-44.7-7-88.3-4.2-123.7 10.9c-36.5 15.6-64.4 44.8-71.8 87.3c-.1 .6-.2 1.1-.2 1.7c-2.8 23.9 .5 45.6 10.1 64.6c4.5 9 10.2 16.9 16.7 23.9L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-209.9 0-.4-.1-1.1-.3c-36-10.8-65.2-19.6-85.2-33.1c-9.3-6.3-15-12.6-18.2-19.1c-3.1-6.1-5.2-14.6-3.8-27.4zM348.9 337.2c2.7 6.5 4.4 15.8 1.9 30.1c-3 17.6-13.8 30.8-33.9 39.4c-21.1 9-51.7 12.3-88.5 6.5c-18-2.9-49.1-13.5-74.4-22.1c-5.6-1.9-11-3.7-15.9-5.4c-16.8-5.6-34.9 3.5-40.5 20.3s3.5 34.9 20.3 40.5c3.6 1.2 7.9 2.7 12.7 4.3c0 0 0 0 0 0s0 0 0 0c24.9 8.5 63.6 21.7 87.6 25.6c0 0 0 0 0 0l.2 0c44.7 7 88.3 4.2 123.7-10.9c36.5-15.6 64.4-44.8 71.8-87.3c3.6-21 2.7-40.4-3.1-58.1l-75.7 0c7 5.6 11.4 11.2 13.9 17.2z' }, run: () => props.editor.chain().focus().toggleStrike().run(), active: () => props.editor.isActive('strike'), toggle: true },
  { tool: 'heading2', label: t('richText.heading2'), run: () => props.editor.chain().focus().toggleHeading({ level: 2 }).run(), active: () => props.editor.isActive('heading', { level: 2 }), toggle: true },
  { tool: 'heading3', label: t('richText.heading3'), run: () => props.editor.chain().focus().toggleHeading({ level: 3 }).run(), active: () => props.editor.isActive('heading', { level: 3 }), toggle: true },
  { tool: 'heading4', label: t('richText.heading4'), run: () => props.editor.chain().focus().toggleHeading({ level: 4 }).run(), active: () => props.editor.isActive('heading', { level: 4 }), toggle: true },
  { tool: 'bulletList', label: t('richText.bulletList'), icon: { viewBox: '0 0 512 512', path: 'M64 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM64 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zm48-208a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z' }, run: () => props.editor.chain().focus().toggleBulletList().run(), active: () => props.editor.isActive('bulletList'), toggle: true },
  { tool: 'orderedList', label: t('richText.orderedList'), icon: { viewBox: '0 0 512 512', path: 'M24 56c0-13.3 10.7-24 24-24l32 0c13.3 0 24 10.7 24 24l0 120 16 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l16 0 0-96-8 0C34.7 80 24 69.3 24 56zM86.7 341.2c-6.5-7.4-18.3-6.9-24 1.2L51.5 357.9c-7.7 10.8-22.7 13.3-33.5 5.6s-13.3-22.7-5.6-33.5l11.1-15.6c23.7-33.2 72.3-35.6 99.2-4.9c21.3 24.4 20.8 60.9-1.1 84.7L86.8 432l33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-88 0c-9.5 0-18.2-5.6-22-14.4s-2.1-18.9 4.3-25.9l72-78c5.3-5.8 5.4-14.6 .3-20.5zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z' }, run: () => props.editor.chain().focus().toggleOrderedList().run(), active: () => props.editor.isActive('orderedList'), toggle: true },
  { tool: 'blockquote', label: t('richText.blockquote'), icon: { viewBox: '0 0 448 512', path: 'M448 296c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 32 0 32 0 72zm-256 0c0 66.3-53.7 120-120 120l-8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l8 0c30.9 0 56-25.1 56-56l0-8-64 0c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l64 0c35.3 0 64 28.7 64 64l0 32 0 32 0 72z' }, run: () => props.editor.chain().focus().toggleBlockquote().run(), active: () => props.editor.isActive('blockquote'), toggle: true },
  { tool: 'horizontalRule', label: t('richText.horizontalRule'), icon: { viewBox: '0 0 448 512', path: 'M432 256c0 17.7-14.3 32-32 32L48 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l352 0c17.7 0 32 14.3 32 32z' }, run: () => props.editor.chain().focus().setHorizontalRule().run(), active: () => false, toggle: false },
  { tool: 'table', label: t('richText.table'), icon: { viewBox: '0 0 512 512', path: 'M64 256l0-96 160 0 0 96L64 256zm0 64l160 0 0 96L64 416l0-96zm224 96l0-96 160 0 0 96-160 0zM448 256l-160 0 0-96 160 0 0 96zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z' }, run: () => props.editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), active: () => props.editor.isActive('table'), toggle: true },
  { tool: 'clearFormatting', label: t('richText.clearFormatting'), icon: { viewBox: '0 0 576 512', path: 'M290.7 57.4L57.4 290.7c-25 25-25 65.5 0 90.5l80 80c12 12 28.3 18.7 45.3 18.7L288 480l9.4 0L512 480c17.7 0 32-14.3 32-32s-14.3-32-32-32l-124.1 0L518.6 285.3c25-25 25-65.5 0-90.5L381.3 57.4c-25-25-65.5-25-90.5 0zM297.4 416l-9.4 0-105.4 0-80-80L227.3 211.3 364.7 348.7 297.4 416z' }, run: () => props.editor.chain().focus().unsetAllMarks().clearNodes().run(), active: () => false, toggle: false },
]

// Só as ferramentas presentes em `tools`: uma ferramenta ausente não existe
// neste editor, não aparece como botão desabilitado. `version.value` é lido
// aqui (sem uso) só para o computed depender dele e reavaliar `active()` a
// cada transação do editor — ver comentário do `watch` acima.
const buttons = computed(() => {
  void version.value
  return ALL.filter(b => props.tools.includes(b.tool))
})

/** Badge textual dos níveis de heading — ver comentário de `ToolButton.icon`. */
const HEADING_BADGE: Partial<Record<RichTextTool, string>> = {
  heading2: 'H2', heading3: 'H3', heading4: 'H4',
}
</script>

<template>
  <div class="veo-rich-text__toolbar" role="toolbar" :aria-label="t('richText.toolbar')">
    <button
      v-for="b in buttons"
      :key="b.tool"
      type="button"
      class="veo-rich-text__tool"
      :class="{ '-active': b.active() }"
      :title="b.label"
      :aria-label="b.label"
      :aria-pressed="b.toggle ? b.active() : undefined"
      :disabled="disabled"
      @click="b.run()"
    >
      <svg v-if="b.icon" :viewBox="b.icon.viewBox" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path :d="b.icon.path" />
      </svg>
      <span v-else class="veo-rich-text__tool-badge">{{ HEADING_BADGE[b.tool] }}</span>
    </button>
  </div>
</template>

<style lang="scss">
.veo-rich-text__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--veo-space-0-5);
  padding: var(--veo-space-1-5) var(--veo-space-2);
  border-bottom: 1px solid var(--veo-border-default);
  background: var(--veo-bg-surface-2);
}

.veo-rich-text__tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 var(--veo-space-1);
  border: none;
  border-radius: var(--veo-radius-sm);
  background: transparent;
  color: var(--veo-text-secondary);
  cursor: pointer;
  transition:
    background-color var(--veo-transition-fast),
    color var(--veo-transition-fast);

  &:hover:not(:disabled):not(.-active) {
    background: var(--veo-bg-surface);
    color: var(--veo-text-primary);
  }

  &.-active {
    background: var(--veo-brand-subtle);
    color: var(--veo-brand-default);
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  @include focus-visible-ring;

  &-badge {
    @include text-body-small;
    font-weight: var(--veo-font-weight-medium);
  }
}
</style>
