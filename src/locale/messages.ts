export interface VeoMessages {
  integrationStatus: { active: string; syncError: string; inactive: string; syncing: string }
  integrationActions: { sync: string; configure: string }
  inquiryStatus: { new: string; active: string; won: string; lost: string }
  listingStatus: { active: string; pending: string; draft: string; archived: string }
  actions: { close: string; closeModal: string; closeDrawer: string; closeToast: string; edit: string; delete: string }
  search: { placeholder: string }
  table: { emptyDescription: string }
  richText: {
    bold: string; italic: string; underline: string; strike: string
    heading2: string; heading3: string; heading4: string
    bulletList: string; orderedList: string; blockquote: string
    horizontalRule: string; table: string; image: string; link: string
    clearFormatting: string
    /** Nome acessível da barra (`role="toolbar"` sem nome não se distingue de outra). */
    toolbar: string
    sourceView: string; visualView: string
    /** Nome acessível do campo `<textarea>` do modo código (fallback sem `label`) — não é o rótulo do botão que alterna modo, ver `sourceView`. */
    sourceFieldName: string
    conversionWarning: string
  }
  fileUpload: { placeholder: string; browseLabel: string; addMoreLabel: string; clearAllLabel: string }
}

/**
 * Chaves dotted válidas para t() — segurança em tempo de compilação.
 * Mapped type NÃO-recursivo de 1 nível (VeoMessages tem exatamente 2 níveis: grupo →
 * chave string). Uma versão recursiva genérica auto-referente (`DottedKeys<T>` que se
 * chama em `DottedKeys<T[K]>`) faz o TypeScript 5.9.3 estourar profundidade de
 * instanciação (TS2589) nesta shape — combinação de mapped type recursivo + template
 * literal + `& string`. Este approach plano deriva as chaves automaticamente de
 * `VeoMessages` (sem listar grupos à mão) sem recursão, evitando o limite.
 */
export type VeoMessageKey = {
  [K in keyof VeoMessages & string]: `${K}.${keyof VeoMessages[K] & string}`
}[keyof VeoMessages & string]

export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }
