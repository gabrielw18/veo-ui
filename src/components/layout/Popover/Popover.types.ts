export type PopoverPlacement =
  | 'top'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'right'

export interface PopoverProps {
  placement?: PopoverPlacement
  offset?: number
  closeOnClickOutside?: boolean
  disabled?: boolean
}
