// =============================================================================
// CONSTANTES — @veo/ui
// Enums para variantes, tamanhos e outros valores reutilizáveis.
// Use sempre estes enums nos defaults de props — nunca magic strings.
// =============================================================================

export enum Variant {
  Primary   = 'primary',
  Secondary = 'secondary',
  Success   = 'success',
  Danger    = 'danger',
  Warning   = 'warning',
}

export enum Size {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
}

export enum Placement {
  Top    = 'top',
  Bottom = 'bottom',
  Left   = 'left',
  Right  = 'right',
}

// Solar Icons — estilos de ícone disponíveis
// https://github.com/saoudi-h/solar-icons
export enum IconWeight {
  Linear      = 'Linear',       // padrão — traço fino
  Bold        = 'Bold',         // preenchido sólido
  BoldDuotone = 'BoldDuotone',  // dois tons com transparência
  Broken      = 'Broken',       // traço com corte
  Outline     = 'Outline',      // outline mais espesso
  TwoTone     = 'TwoTone',      // dois tons acento + base
}
