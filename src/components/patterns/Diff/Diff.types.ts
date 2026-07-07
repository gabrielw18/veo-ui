export type DiffInputType = 'text' | 'textarea'

export interface DiffField {
  key: string
  label: string
  before?: string | number | null
  after?: string | number | null
  /** Only used when `editable` is true. */
  input?: DiffInputType
}

export interface DiffProps {
  fields: DiffField[]
  editable?: boolean
  /** v-model:values — current edited values keyed by field.key (editable mode). */
  values?: Record<string, string>
}
