<script setup lang="ts">
import { computed, useId, watch } from 'vue'

import { useEditor, EditorContent } from '@tiptap/vue-3'

import { extensionsFor, DEFAULT_TOOLS } from './schema'

import type { RichTextEmits, RichTextProps } from './RichText.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<RichTextProps>(), {
  state:          'default',
  rows:           8,
  showHelperText: true,
  tools:          () => DEFAULT_TOOLS,
})

const emit = defineEmits<RichTextEmits>()

const autoId   = useId()
const editorId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-rich-text',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

const minHeight = computed(() => `${props.rows * 1.5}em`)

const editor = useEditor({
  content: props.modelValue ?? '',
  extensions: extensionsFor(props.tools),
  editable: !props.disabled && !props.readonly,
  onUpdate: ({ editor }) => emit('update:modelValue', editor.getHTML()),
})

// Só reescreve o conteúdo quando a mudança veio de FORA: `getHTML()` normaliza,
// então comparar com o próprio HTML do editor evita o laço
// (update → modelValue → setContent → update…) e o cursor pulando a cada tecla.
watch(() => props.modelValue, (valor) => {
  const atual = editor.value?.getHTML()
  if (editor.value && valor !== undefined && valor !== atual) {
    editor.value.commands.setContent(valor, { emitUpdate: false })
  }
})

watch(() => [props.disabled, props.readonly], () => {
  editor.value?.setEditable(!props.disabled && !props.readonly)
})
</script>

<template>
  <div :class="classList">
    <label v-if="label" :for="editorId" class="veo-rich-text__label">{{ label }}</label>

    <div class="veo-rich-text__frame">
      <EditorContent :id="editorId" :editor="editor" class="veo-rich-text__content" v-bind="$attrs" />
    </div>

    <span v-if="showHelperText && helperText" class="veo-rich-text__helper">{{ helperText }}</span>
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
