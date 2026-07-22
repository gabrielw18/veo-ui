<script setup lang="ts">
// `image` e `link` estão em `RichTextTool` (existem no schema, ver `schema.ts`)
// mas NÃO ganham botão nesta versão: os dois exigem entrada de URL (upload?
// modal? input inline?) — uma decisão de UX própria que ainda não foi tomada.
// Ausência de botão aqui não é esquecimento; é escopo desta task.
import { computed, ref, watch } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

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

interface ToolButton {
  tool: RichTextTool
  label: string
  /** Nome do ícone em `@solar-icons/vue` (ver `VeoIcon`). Ausente só para os
   *  níveis de heading — o pacote não tem ícone de "H2"/"H3"/"H4" (verificado:
   *  nenhum ícone com "heading"/"header"/número no nome existe no pacote
   *  instalado); o rótulo "H2" é notação universal de nível, não depende de
   *  idioma como a inicial do rótulo localizado dependeria. */
  icon?: string
  run: () => void
  active: () => boolean
  /** `true` = alterna um estado (negrito ligado/desligado) e por isso ganha
   *  `aria-pressed`. `false` = ação de uma vez só (inserir linha divisória,
   *  limpar formatação): `aria-pressed="false"` anunciaria "alternador
   *  desligado" para algo que não alterna, então o atributo é omitido. */
  toggle: boolean
}

const ALL: ToolButton[] = [
  { tool: 'bold', label: t('richText.bold'), icon: 'TextBold', run: () => props.editor.chain().focus().toggleBold().run(), active: () => props.editor.isActive('bold'), toggle: true },
  { tool: 'italic', label: t('richText.italic'), icon: 'TextItalic', run: () => props.editor.chain().focus().toggleItalic().run(), active: () => props.editor.isActive('italic'), toggle: true },
  { tool: 'underline', label: t('richText.underline'), icon: 'TextUnderline', run: () => props.editor.chain().focus().toggleUnderline().run(), active: () => props.editor.isActive('underline'), toggle: true },
  { tool: 'strike', label: t('richText.strike'), icon: 'TextCross', run: () => props.editor.chain().focus().toggleStrike().run(), active: () => props.editor.isActive('strike'), toggle: true },
  { tool: 'heading2', label: t('richText.heading2'), run: () => props.editor.chain().focus().toggleHeading({ level: 2 }).run(), active: () => props.editor.isActive('heading', { level: 2 }), toggle: true },
  { tool: 'heading3', label: t('richText.heading3'), run: () => props.editor.chain().focus().toggleHeading({ level: 3 }).run(), active: () => props.editor.isActive('heading', { level: 3 }), toggle: true },
  { tool: 'heading4', label: t('richText.heading4'), run: () => props.editor.chain().focus().toggleHeading({ level: 4 }).run(), active: () => props.editor.isActive('heading', { level: 4 }), toggle: true },
  { tool: 'bulletList', label: t('richText.bulletList'), icon: 'List', run: () => props.editor.chain().focus().toggleBulletList().run(), active: () => props.editor.isActive('bulletList'), toggle: true },
  { tool: 'orderedList', label: t('richText.orderedList'), icon: 'Playlist', run: () => props.editor.chain().focus().toggleOrderedList().run(), active: () => props.editor.isActive('orderedList'), toggle: true },
  { tool: 'blockquote', label: t('richText.blockquote'), icon: 'ChatSquare2', run: () => props.editor.chain().focus().toggleBlockquote().run(), active: () => props.editor.isActive('blockquote'), toggle: true },
  { tool: 'horizontalRule', label: t('richText.horizontalRule'), icon: 'MinusSquare', run: () => props.editor.chain().focus().setHorizontalRule().run(), active: () => false, toggle: false },
  { tool: 'table', label: t('richText.table'), icon: 'Widget', run: () => props.editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), active: () => props.editor.isActive('table'), toggle: true },
  { tool: 'clearFormatting', label: t('richText.clearFormatting'), icon: 'Eraser', run: () => props.editor.chain().focus().unsetAllMarks().clearNodes().run(), active: () => false, toggle: false },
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
      <VeoIcon v-if="b.icon" :icon="b.icon" :size="18" />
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
