import type { Placement } from '@/types'

export type TooltipStrategy = 'inline' | 'floating'

export type TooltipTone = 'default' | 'subtle'

export interface TooltipProps {
  content: string
  placement?: Placement
  disabled?: boolean
  /**
   * `inline` — posicionamento absoluto no âncora (padrão).
   * `floating` — `position: fixed` + `Teleport` no `body` (sidebars colapsadas, overflow).
   */
  strategy?: TooltipStrategy
  /** `subtle` — contraste baixo para navegação densa; `default` — tooltip padrão. */
  tone?: TooltipTone
}
