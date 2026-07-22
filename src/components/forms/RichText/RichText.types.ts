export type RichTextTool =
  | 'bold' | 'italic' | 'underline' | 'strike'
  | 'heading2' | 'heading3' | 'heading4'
  | 'bulletList' | 'orderedList' | 'blockquote'
  | 'horizontalRule' | 'table' | 'image' | 'link' | 'clearFormatting'

export type RichTextState = 'default' | 'error' | 'success'

export interface RichTextProps {
  modelValue?: string
  /** Quais ferramentas existem. Monta a barra E o schema — uma ferramenta ausente
   *  não pode ser produzida nem digitando, nem colando. */
  tools?: RichTextTool[]
  /** Habilita o botão que alterna para a visão de código HTML. */
  allowSourceView?: boolean
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
  readonly?: boolean
  rows?: number
  state?: RichTextState
  helperText?: string
  showHelperText?: boolean
}

export interface RichTextEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'conversionWarning', payload: { lostTags: string[] }): void
}
