export type RichTextTool =
  | 'bold' | 'italic' | 'underline' | 'strike'
  | 'heading2' | 'heading3' | 'heading4'
  | 'bulletList' | 'orderedList' | 'blockquote'
  | 'horizontalRule' | 'table' | 'image' | 'link' | 'clearFormatting'

export type RichTextState = 'default' | 'error' | 'success'

export interface RichTextProps {
  /**
   * HTML do conteúdo.
   *
   * O componente devolve o valor CONFORMADO ao schema (o que o editor de fato
   * mostra) quando o usuário vem do modo código para o modo visual — junto com
   * `conversionWarning`. É deliberado que isso NÃO valha para a montagem: entrar
   * no modo visual é escolha do usuário, avisada antes; montar não é, e reescrever
   * o valor de quem nunca abriu o editor seria alteração silenciosa. Consequência
   * esperada (não é bug a "consertar"): quem monta com HTML fora do schema e nunca
   * alterna nem edita continua com o `modelValue` original, byte a byte, enquanto o
   * editor exibe a versão filtrada.
   */
  modelValue?: string
  /** Quais ferramentas existem. Monta a barra E o schema — uma ferramenta ausente
   *  não pode ser produzida nem digitando, nem colando.
   *
   *  `link` e `image` existem no schema (sobrevivem a colagem e à ida e volta pelo
   *  modo código) mas NÃO têm botão nem qualquer outro caminho de criação nesta
   *  versão: inserir os dois exige uma entrada de URL cuja UX ainda não foi
   *  decidida. Incluí-los em `tools` só preserva o que já existe.
   *
   *  Mudar `tools` depois de montado RECRIA o editor com o schema novo: o conteúdo
   *  atual é reprocessado pelas extensões novas e o que não couber sai (o schema
   *  ganha, e o `modelValue` acompanha). */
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
