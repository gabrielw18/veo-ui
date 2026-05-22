import type { InputState } from '../Input/Input.types'

export type { InputState as FileUploadState }

export type FileUploadLayout = 'list' | 'grid'

export interface FileUploadRejectDetail {
  file: File
  reason: 'type' | 'size' | 'limit'
}

export interface FileUploadProps {
  modelValue?: File[]
  label?: string
  helperText?: string
  placeholder?: string
  state?: InputState
  disabled?: boolean
  id?: string
  accept?: string
  /** Allow selecting more than one file per pick / drop. Default `true`. */
  multiple?: boolean
  maxFiles?: number
  maxSize?: number
  showHelperText?: boolean
  /** When `true`, image files render thumbnail previews. Default `true`. */
  showThumbs?: boolean
  /** `list` — files below dropzone; `grid` — thumbnail gallery inside dropzone. */
  layout?: FileUploadLayout
  /** Show built-in dropzone actions (browse, add more, clear all). Default `true`. */
  showDropzoneActions?: boolean
  browseLabel?: string
  addMoreLabel?: string
  clearAllLabel?: string
}

export interface FileUploadEmits {
  (e: 'update:modelValue', value: File[]): void
  (e: 'reject', detail: FileUploadRejectDetail): void
  (e: 'error', message: string): void
  (e: 'clear'): void
}

export interface FileUploadFileActionSlotProps {
  file: File
  index: number
  remove: () => void
}

export interface FileUploadDropzoneActionSlotProps {
  browse: () => void
  clearAll: () => void
  canAddMore: boolean
  hasFiles: boolean
  count: number
  maxFiles?: number
}
