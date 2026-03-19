/**
 * Icon.types.ts
 * Wrapper sobre @solar-icons/vue
 *
 * API da lib (confirmada npm):
 *   props: size, weight, color, mirrored
 *   weight: 'Bold' | 'Linear' | 'Outline' | 'BoldDuotone' | 'LineDuotone' | 'Broken'
 *   import: import { ArrowUp } from '@solar-icons/vue'
 *   config: import { useSolar } from '@solar-icons/vue'
 */

export type IconWeight =
  | 'Bold'
  | 'Linear'
  | 'Outline'
  | 'BoldDuotone'
  | 'LineDuotone'
  | 'Broken'

export interface IconProps {
  /** Nome semântico do Veo (usa ICON_MAP). Ex: 'dashboard', 'leads' */
  name?: string
  /** Nome direto do Solar Icons PascalCase. Ex: 'Widget5', 'TrashBinMinimalistic' */
  icon?: string
  /** Tamanho em px. Padrão: 16 */
  size?: number | string
  /**
   * Estilo do ícone.
   * Padrão: 'Linear' — traço fino, ideal para UI geral.
   * 'Bold' — preenchido, para estados ativos e ênfase.
   */
  weight?: IconWeight
  /** Cor. Padrão: 'currentColor' (herda do CSS pai) */
  color?: string
  /** Espelha horizontalmente */
  mirrored?: boolean
}

/**
 * Mapeamento semântico do projeto → nome Solar Icons
 * Referência de nomes: https://solar-icons.vercel.app
 *
 * Nomes Solar confirmados pela sidebar do Figma:
 *   Dashboard, Estoque, Portais, Site, Leads, WhatsApp IA, Configurações
 */
export const ICON_MAP = {
  // ── Sidebar / Navegação ─────────────────────────────
  dashboard:       'Widget5',
  estoque:         'Archive',
  portais:         'Global',
  site:            'Monitor',
  leads:           'UsersGroupTwoRounded',
  relatorios:      'ChartSquare',
  whatsapp:        'ChatRoundDots',
  configuracoes:   'Settings',
  usuarios:        'UserCircle',
  faturamento:     'CardSend',
  dominio:         'Routing',
  integracoes:     'Plug2',
  notificacoes:    'Bell',
  seguranca:       'ShieldKeyhole',

  // ── Ações gerais ────────────────────────────────────
  add:             'AddCircle',
  edit:            'Pen2',
  delete:          'TrashBinMinimalistic',
  search:          'Magnifer',
  filter:          'FilterLinear',
  close:           'CloseCircle',
  check:           'CheckCircle',
  info:            'InfoCircle',
  warning:         'DangerCircle',
  copy:            'Copy',
  download:        'DownloadMinimalistic',
  upload:          'UploadMinimalistic',
  refresh:         'Restart',
  logout:          'Logout',
  menu:            'HamburgerMenu',
  externalLink:    'SquareArrowRightUp',
  eye:             'Eye',
  eyeOff:          'EyeClosed',
  send:            'Plain2',
  calendar:        'Calendar',
  tag:             'Tag',

  // ── Chevrons ────────────────────────────────────────
  chevronDown:     'AltArrowDown',
  chevronUp:       'AltArrowUp',
  chevronRight:    'AltArrowRight',
  chevronLeft:     'AltArrowLeft',

  // ── Veículos / Automotivo ───────────────────────────
  vehicle:         'Car',
  km:              'Speedometer',

  // ── IA / WhatsApp ───────────────────────────────────
  ai:              'MagicStick',
  message:         'ChatRoundLine',
} as const

export type IconName = keyof typeof ICON_MAP
