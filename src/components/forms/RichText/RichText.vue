<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId, watch } from 'vue'

import { Placeholder } from '@tiptap/extensions'
import { Editor, EditorContent } from '@tiptap/vue-3'

import { useVeoLocale } from '../../../locale'

import RichTextToolbar from './RichTextToolbar.vue'
import { extensionsFor, DEFAULT_TOOLS, conformToSchema, lostTagsOnConversion } from './schema'

import type { RichTextEmits, RichTextProps } from './RichText.types'
import type { EditorOptions } from '@tiptap/vue-3'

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
// no elemento contenteditable de verdade, ver comentário em `editorOptions`.
const labelId  = computed(() => `${editorId.value}-label`)

const classList = computed(() => [
  'veo-rich-text',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

const minHeight = computed(() => `${props.rows * 1.5}em`)

const sourceMode = ref(false)
const lostTags = ref<string[]>([])
const sourceEl = ref<HTMLTextAreaElement>()

function editorOptions(content: string): Partial<EditorOptions> {
  return {
    content,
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
      // O `EditorContent` NÃO recebe `id`: dois elementos com o mesmo id
      // (wrapper + `.tiptap`) tornavam o alvo do `aria-labelledby`/`for`
      // ambíguo — o id pertence ao editável de verdade.
      attributes: {
        id: editorId.value,
        ...(props.label ? { 'aria-labelledby': labelId.value } : {}),
      },
    },
    onUpdate: ({ editor }) => {
      // O aviso descreve a conversão que acabou de acontecer; à primeira
      // edição ele deixa de valer (o conteúdo já é o do schema) e some.
      lostTags.value = []
      emit('update:modelValue', editor.getHTML())
    },
  }
}

// `useEditor` do `@tiptap/vue-3` é literalmente `shallowRef` + `new Editor` no
// mount + `destroy` no unmount, sem caminho para recriar. A instância é montada
// à mão aqui porque `tools` muda o SCHEMA, e schema é imutável numa instância
// viva do ProseMirror — ver o watch de `toolsKey` abaixo.
const editor = shallowRef<Editor>()
// Sobe a cada instância nova e vira `key` do `EditorContent`: sem isso o
// wrapper seria reaproveitado e o `EditorContent` ANEXARIA o DOM do editor novo
// ao lado do DOM do antigo (ele só faz `append`, nunca limpa o container).
const editorInstance = ref(0)

onMounted(() => { editor.value = new Editor(editorOptions(props.modelValue ?? '')) })
onBeforeUnmount(() => { editor.value?.destroy() })

function focusEditor() {
  // Ramifica por modo: no modo código a view do TipTap está desmontada e
  // `chain().focus()` não leva o cursor a lugar nenhum visível — quem recebe o
  // foco é o `<textarea>`.
  if (sourceMode.value) sourceEl.value?.focus()
  else editor.value?.chain().focus().run()
}

function toSourceMode() {
  sourceMode.value = true
  lostTags.value = []
}

/**
 * Ir do HTML cru para o visual é destrutivo por natureza: o TipTap converte ao
 * schema e o que não couber vira texto. Avisamos ANTES (`conversionWarning` +
 * faixa na tela) e só então conformamos o `modelValue` ao schema — ver o
 * JSDoc de `RichTextProps.modelValue` para por que a conformação acontece aqui
 * e não na montagem.
 */
function toVisualMode() {
  const original = props.modelValue ?? ''
  const perdidas = lostTagsOnConversion(original, props.tools)
  if (perdidas.length > 0) emit('conversionWarning', { lostTags: perdidas })
  sourceMode.value = false

  const conformado = conformToSchema(original, props.tools)
  // `lostTags` é atribuído DEPOIS do emit porque `onUpdate` do editor limpa a
  // faixa; a conformação abaixo pode disparar um ciclo de atualização.
  lostTags.value = perdidas
  if (conformado !== original) emit('update:modelValue', conformado)
}

// Trocar `tools` troca o schema, e o schema é fixado na criação do editor:
// antes, a barra passava a mostrar o botão novo (lê `props.tools`) enquanto o
// editor continuava com o schema velho — botão que não faz nada, em silêncio.
// Aqui o schema ganha: o editor é recriado com as extensões novas e o conteúdo
// atual é reprocessado por elas (o que não couber no schema novo sai).
const toolsKey = computed(() => props.tools.join('|'))

watch(toolsKey, () => {
  const atual = editor.value?.getHTML() ?? props.modelValue ?? ''
  editor.value?.destroy()
  editorInstance.value++
  editor.value = new Editor(editorOptions(atual))
  const conformado = editor.value.getHTML()
  // A regra do produto é: conformar ao schema só acontece no modo visual, e só
  // avisado (`toVisualMode`). No modo código o `<textarea>` mostra o
  // `modelValue` cru — reescrevê-lo aqui trocaria o que o usuário está digitando
  // por baixo dele, sem aviso nenhum, só porque `tools` mudou. A instância É
  // recriada de qualquer forma (barra e schema seguem juntos); a conformação
  // fica para a próxima ida ao modo visual.
  if (!sourceMode.value && conformado !== props.modelValue) emit('update:modelValue', conformado)
})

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
        ref="sourceEl"
        class="veo-rich-text__source"
        :aria-labelledby="label ? labelId : undefined"
        :aria-label="label ? undefined : t('richText.sourceFieldName')"
        :rows="rows"
        :value="modelValue"
        :disabled="disabled"
        :readonly="readonly"
        @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      ></textarea>

      <template v-else>
        <RichTextToolbar v-if="editor" :editor="editor" :tools="tools" :disabled="disabled || readonly" />
        <EditorContent :key="editorInstance" :editor="editor" class="veo-rich-text__content" v-bind="$attrs" />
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

    // O preflight do Tailwind (`globals.scss` deste repo) zera lista, tabela,
    // citação e régua: medido, `ul` fica `list-style:none; padding-left:0` e
    // célula de tabela fica sem borda e sem padding. Como `bulletList`/
    // `orderedList` são ferramentas PADRÃO, sem estas regras uma lista sai
    // idêntica a parágrafos e a tabela sai sem grade — um WYSIWYG em que o
    // resultado não aparece. Descendente puro (sem `:deep()`, que este `<style>`
    // não-`scoped` descartaria) até o `.tiptap` real.
    .tiptap {
      > :first-child { margin-top: 0; }
      > :last-child  { margin-bottom: 0; }

      p, ul, ol, blockquote, table, hr, h2, h3, h4 {
        margin: 0 0 var(--veo-space-3);
      }

      h2 { @include text-heading-h3; }
      h3 { @include text-heading-h4; }
      h4 { @include text-body-semibold; }

      ul, ol {
        padding-left: var(--veo-space-6);
      }

      ul { list-style: disc; }
      ol { list-style: decimal; }

      li {
        display: list-item;

        // As listas do StarterKit envolvem o texto do item num `<p>` — sem isto
        // cada item carregaria a margem inteira de parágrafo.
        > p { margin: 0; }
      }

      li + li { margin-top: var(--veo-space-1); }

      blockquote {
        padding-left: var(--veo-space-3);
        border-left: 3px solid var(--veo-border-strong);
        color: var(--veo-text-secondary);
      }

      hr {
        height: 0;
        border: none;
        border-top: 1px solid var(--veo-border-default);
      }

      table {
        width: 100%;
        table-layout: fixed;
        border-collapse: collapse;
      }

      td, th {
        position: relative;
        padding: var(--veo-space-1-5) var(--veo-space-2);
        border: 1px solid var(--veo-border-default);
        vertical-align: top;
        text-align: left;
      }

      th {
        background: var(--veo-bg-surface-2);
        font-weight: var(--veo-font-weight-semibold);
      }

      // Seleção de célula do `@tiptap/extension-table`: sem realce visível não
      // dá para ver o que está selecionado ao arrastar por várias células.
      .selectedCell::after {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--veo-brand-subtle);
        opacity: 0.5;
        pointer-events: none;
      }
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
