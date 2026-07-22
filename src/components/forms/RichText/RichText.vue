<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'

import { Placeholder } from '@tiptap/extensions'
import { useEditor, EditorContent } from '@tiptap/vue-3'

import { useVeoLocale } from '../../../locale'

import RichTextToolbar from './RichTextToolbar.vue'
import { extensionsFor, DEFAULT_TOOLS, lostTagsOnConversion } from './schema'

import type { RichTextEmits, RichTextProps } from './RichText.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<RichTextProps>(), {
  state:          'default',
  rows:           8,
  showHelperText: true,
  tools:          () => DEFAULT_TOOLS,
})

const emit = defineEmits<RichTextEmits>()

const { t } = useVeoLocale()

const autoId   = useId()
const editorId = computed(() => props.id ?? autoId)
// Id do <label> em si (não do campo) — é o alvo do `aria-labelledby` colocado
// no elemento contenteditable de verdade, ver comentário abaixo do `useEditor`.
const labelId  = computed(() => `${editorId.value}-label`)

const classList = computed(() => [
  'veo-rich-text',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

const minHeight = computed(() => `${props.rows * 1.5}em`)

const editor = useEditor({
  content: props.modelValue ?? '',
  // `@tiptap/extensions` não é importado por acaso: é dependência de verdade
  // do `@tiptap/starter-kit` (não peer — sempre presente onde o StarterKit
  // está), é de lá que sai o `Placeholder`. O `StarterKit` em si NÃO o
  // configura por padrão (verificado: não há menção a `placeholder` no
  // `.d.ts` do pacote) — por isso ele é somado aqui, fora do `extensionsFor`
  // de `schema.ts`, e não dentro do contrato de schema.
  extensions: [...extensionsFor(props.tools), Placeholder.configure({
    // Função, não string: reavaliada a cada decoração, então acompanha
    // mudanças posteriores de `props.placeholder` sem recriar o editor.
    placeholder: () => props.placeholder ?? '',
  })],
  editable: !props.disabled && !props.readonly,
  editorProps: {
    // O `id`/`aria-labelledby` vão no elemento contenteditable de verdade
    // (o `.tiptap` que o TipTap anexa DENTRO do wrapper do `EditorContent`),
    // não no wrapper. Um `<label for="...">` apontando pro wrapper nunca
    // focava nada porque o alvo real ficava um nível abaixo. E mesmo
    // apontando certo, `for`/`id` não focaria sozinho: `<div contenteditable>`
    // não é um "labelable element" da spec (só button/input/select/textarea/
    // etc. são) — por isso o foco por clique no rótulo é feito à mão
    // (`focusEditor`, ligado no `@click` do label) e a associação para leitor
    // de tela usa `aria-labelledby`, que é o mecanismo ARIA correto para um
    // widget custom (o `for` ficaria inválido/ignorado num alvo não rotulável).
    attributes: {
      id: editorId.value,
      ...(props.label ? { 'aria-labelledby': labelId.value } : {}),
    },
  },
  onUpdate: ({ editor }) => emit('update:modelValue', editor.getHTML()),
})

function focusEditor() {
  editor.value?.chain().focus().run()
}

const sourceMode = ref(false)
const lostTags = ref<string[]>([])

function toSourceMode() {
  sourceMode.value = true
  lostTags.value = []
}

/**
 * Ir do HTML cru para o visual é destrutivo por natureza: o TipTap converte ao
 * schema e o que não couber vira texto. Por isso avisamos ANTES, em vez de
 * alterar o conteúdo do usuário em silêncio.
 */
function toVisualMode() {
  const perdidas = lostTagsOnConversion(props.modelValue ?? '', props.tools)
  lostTags.value = perdidas
  if (perdidas.length > 0) emit('conversionWarning', { lostTags: perdidas })
  sourceMode.value = false
}

// Só reescreve o conteúdo quando a mudança veio de FORA: `getHTML()` normaliza,
// então comparar com o próprio HTML do editor evita o laço
// (update → modelValue → setContent → update…) e o cursor pulando a cada tecla.
watch(() => props.modelValue, (value) => {
  const current = editor.value?.getHTML()
  if (editor.value && value !== undefined && value !== current) {
    editor.value.commands.setContent(value, { emitUpdate: false })
  }
})

watch(() => [props.disabled, props.readonly], () => {
  editor.value?.setEditable(!props.disabled && !props.readonly)
})
</script>

<template>
  <div :class="classList">
    <label v-if="label" :id="labelId" class="veo-rich-text__label" @click="focusEditor">{{ label }}</label>

    <div class="veo-rich-text__frame">
      <div v-if="allowSourceView" class="veo-rich-text__modes">
        <button type="button" class="veo-rich-text__mode" :disabled="disabled" @click="sourceMode ? toVisualMode() : toSourceMode()">
          {{ sourceMode ? t('richText.visualView') : t('richText.sourceView') }}
        </button>
      </div>

      <textarea
        v-if="sourceMode"
        :id="editorId"
        class="veo-rich-text__source"
        :rows="rows"
        :value="modelValue"
        :disabled="disabled"
        :readonly="readonly"
        @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      ></textarea>

      <template v-else>
        <RichTextToolbar v-if="editor" :editor="editor" :tools="tools" :disabled="disabled || readonly" />
        <EditorContent :id="editorId" :editor="editor" class="veo-rich-text__content" v-bind="$attrs" />
      </template>

      <p v-if="lostTags.length > 0" class="veo-rich-text__warning">
        {{ t('richText.conversionWarning') }} {{ lostTags.join(', ') }}
      </p>
    </div>

    <p v-if="showHelperText && helperText" class="veo-rich-text__helper">{{ helperText }}</p>
  </div>
</template>

<style lang="scss">
.veo-rich-text {
  display: flex;
  flex-direction: column;
  gap: 4px;

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__frame {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    transition: border-color var(--veo-transition-fast);

    &:focus-within {
      border-color: var(--veo-border-strong);
    }
  }

  &__content {
    padding: 10px 15px;
    @include text-body;
    color: var(--veo-text-primary);
    font-family: var(--veo-font-body);

    // Sem `scoped` neste bloco de estilo (padrão do repo) — `:deep()` não faz
    // nada aqui (o compilador o descarta e quebra o seletor); descendente puro
    // é o que de fato atinge o `.tiptap` que o `EditorContent` renderiza dentro.
    .tiptap {
      outline: none;
      min-height: v-bind(minHeight);
    }

    // `Placeholder` (item 3) só marca o nó vazio com a classe/atributo — quem
    // desenha o texto é este `::before` (mesmo padrão da doc oficial do
    // TipTap), usando o token de cor que o `Textarea::placeholder` já usa.
    .tiptap p.is-editor-empty:first-child::before {
      content: attr(data-placeholder);
      float: left;
      height: 0;
      pointer-events: none;
      color: var(--veo-text-muted);
    }
  }

  &__modes {
    display: flex;
    justify-content: flex-end;
    padding: var(--veo-space-1-5) var(--veo-space-2);
    border-bottom: 1px solid var(--veo-border-default);
    background: var(--veo-bg-surface-2);
  }

  &__mode {
    @include text-body-small;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--veo-brand-default);
    cursor: pointer;

    &:hover:not(:disabled) {
      text-decoration: underline;
    }

    &:disabled {
      color: var(--veo-text-disabled);
      cursor: default;
    }

    @include focus-visible-ring;
  }

  &__source {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 10px 15px;
    border: none;
    resize: vertical;
    background: transparent;
    color: var(--veo-text-primary);
    font-family: var(--veo-font-mono);
    @include text-body-small;

    &:focus {
      outline: none;
    }
  }

  &__warning {
    @include text-body-small;
    margin: 0;
    padding: var(--veo-space-1-5) var(--veo-space-2);
    border-top: 1px solid var(--veo-border-default);
    color: var(--veo-status-warning);
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &.-error {
    .veo-rich-text__frame {
      border-color: var(--veo-status-error);

      &:focus-within {
        border-color: var(--veo-status-error);
      }
    }

    .veo-rich-text__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-rich-text__frame {
      border-color: var(--veo-status-success);
    }

    .veo-rich-text__helper {
      color: var(--veo-status-success);
    }
  }

  // — Disabled
  &.-disabled {
    pointer-events: none;

    .veo-rich-text__frame {
      background-color: var(--veo-bg-surface-3);
      border-color:     var(--veo-bg-surface-3);
    }

    .veo-rich-text__content {
      color: var(--veo-text-disabled);
    }

    .veo-rich-text__label { color: var(--veo-text-disabled); }
  }
}
</style>
