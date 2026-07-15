export type PopoverPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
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
  /**
   * Quando `true` (padrão), o painel é teletransportado para `body` com
   * `position: fixed`, evitando clip por ancestors com `overflow`.
   * Use `false` só quando o popover precisa permanecer no fluxo local.
   */
  teleport?: boolean
}
