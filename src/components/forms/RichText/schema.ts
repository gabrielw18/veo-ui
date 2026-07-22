/**
 * `tools[]` → extensões do TipTap.
 *
 * Este arquivo é o contrato do componente. O ponto NÃO é montar a barra de
 * botões: é montar o SCHEMA do ProseMirror, que torna impossível o editor
 * produzir uma tag fora de `tools` — nem digitando, nem colando. Uma barra que
 * esconde botões mas mantém o schema aberto deixaria HTML indesejado entrar por
 * colagem, para ser descartado depois, em silêncio, pelo servidor do consumidor.
 *
 * O `StarterKit` vem com bold/italic/strike/underline/code/codeBlock/h1-h6/
 * listas/blockquote/hr/link LIGADOS (verificado na lib real). Por isso cada um é
 * desligado explicitamente quando não pedido — omitir da lista não desliga nada.
 */
import Image from '@tiptap/extension-image'
import { Table, TableRow, TableCell, TableHeader } from '@tiptap/extension-table'
import { generateJSON, generateHTML } from '@tiptap/html'
import StarterKit, { type StarterKitOptions } from '@tiptap/starter-kit'

import type { RichTextTool } from './RichText.types'
import type { Extensions } from '@tiptap/vue-3'

/** Sem `link` e sem `image`: ambos exigem decisão do consumidor. */
export const DEFAULT_TOOLS: RichTextTool[] = [
  'bold', 'italic', 'underline', 'strike',
  'heading2', 'heading3', 'heading4',
  'bulletList', 'orderedList', 'blockquote',
  'horizontalRule', 'clearFormatting',
]

const HEADING_LEVELS: Record<string, number> = { heading2: 2, heading3: 3, heading4: 4 }

// Desvio do brief: o brief pede `Extension[]` como retorno, mas
// `Table`/`TableRow`/`TableHeader`/`TableCell`/`Image` são `Node`, não
// `Extension` — não compila com os tipos reais do TipTap 3.28.0. `Extensions`
// é o tipo que o próprio `@tiptap/core` usa em `EditorOptions.extensions` e em
// `generateHTML`/`generateJSON` (é `AnyExtension[]`, cobre Extension|Node|Mark).
export function extensionsFor(tools: RichTextTool[]): Extensions {
  const has = (t: RichTextTool) => tools.includes(t)
  const levels = Object.entries(HEADING_LEVELS)
    .filter(([tool]) => has(tool as RichTextTool))
    .map(([, level]) => level)

  const extensions: Extensions = [
    StarterKit.configure({
      bold: has('bold') ? undefined : false,
      italic: has('italic') ? undefined : false,
      underline: has('underline') ? undefined : false,
      strike: has('strike') ? undefined : false,
      bulletList: has('bulletList') ? undefined : false,
      orderedList: has('orderedList') ? undefined : false,
      blockquote: has('blockquote') ? undefined : false,
      horizontalRule: has('horizontalRule') ? undefined : false,
      link: has('link') ? undefined : false,
      // `levels` é tipado como `Level` (1..6) no pacote de heading, que não
      // está entre as deps diretas — o cast usa o tipo do próprio campo do
      // StarterKit em vez de importar um tipo de um pacote transitivo.
      heading: (levels.length > 0 ? { levels } : false) as StarterKitOptions['heading'],
      // Não expostos como ferramenta nesta versão — desligados para não
      // entrarem por colagem sem ninguém ter pedido.
      code: false,
      codeBlock: false,
    }),
  ]

  if (has('table')) extensions.push(Table.configure({ resizable: false }), TableRow, TableHeader, TableCell)
  if (has('image')) extensions.push(Image)

  return extensions
}

const TAG_RE = /<\s*([a-zA-Z][a-zA-Z0-9-]*)/g
const COMMENT_RE = /<!--[\s\S]*?-->/g

function tagsIn(html: string): Set<string> {
  // Comentários somem antes da varredura: o TipTap descarta o comentário
  // inteiro ao montar a árvore, então tag dentro dele nunca foi conteúdo vivo
  // (inclui condicionais do Word/Google Docs, ex. `<!--[if gte mso 9]>...`).
  // Sem isso, colar HTML do Word acusa perda de tags que nunca existiram de
  // fato — falso positivo que treina o usuário a ignorar o aviso.
  const semComentarios = html.replace(COMMENT_RE, '')
  const tags = new Set<string>()
  for (const match of semComentarios.matchAll(TAG_RE)) {
    const tag = match[1]
    if (tag !== undefined) tags.add(tag.toLowerCase())
  }
  return tags
}

/**
 * `html` reescrito exatamente como o schema de `tools` o representa.
 *
 * É a mesma ida e volta que o editor faz ao receber conteúdo: o que não couber
 * no schema some (ou vira texto). Serve para deixar o `modelValue` igual ao que
 * o editor mostra — ver `toVisualMode` em `RichText.vue`.
 */
export function conformToSchema(html: string, tools: RichTextTool[]): string {
  if (!html) return html
  const exts = extensionsFor(tools)
  return generateHTML(generateJSON(html, exts), exts)
}

/**
 * Quais tags desaparecem ao converter `html` para o schema de `tools`.
 *
 * Compara o conjunto de tags ANTES e DEPOIS da ida e volta pelo schema. Compara
 * conjuntos, não strings, porque a conversão normaliza (`<li>x</li>` vira
 * `<li><p>x</p></li>`) — comparar texto acusaria normalização como perda e o
 * aviso dispararia à toa, treinando o usuário a ignorá-lo. A varredura por regex
 * só nomeia o que sumiu; quem decide o que sobrevive é o próprio TipTap, na ida
 * e volta. Tag dentro de comentário HTML não entra na contagem de "antes": o
 * comentário nunca foi conteúdo vivo (o TipTap o descarta inteiro), então
 * reportar perda ali seria falso positivo — e é justamente o caso comum de
 * colar HTML exportado do Word/Google Docs, que embute markup em comentários
 * condicionais.
 */
export function lostTagsOnConversion(html: string, tools: RichTextTool[]): string[] {
  if (!html) return []
  const depois = tagsIn(conformToSchema(html, tools))
  return [...tagsIn(html)].filter(tag => !depois.has(tag))
}
