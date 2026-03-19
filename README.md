# @veo/ui

Design System independente — Vue 3 + TypeScript + Tailwind CSS + Solar Icons.

## Instalação

```bash
pnpm add @veo/ui @solar-icons/vue
```

## Setup no app consumidor

```ts
// tailwind.config.ts
import veoPreset from '@veo/ui/tailwind'

export default {
  presets: [veoPreset],
  content: [
    './src/**/*.{vue,ts}',
    './node_modules/@veo/ui/dist/**/*.js',
  ],
}
```

```ts
// main.ts
import '@veo/ui/styles'   // CSS vars dark + light mode
```

```ts
// App.vue ou layout raiz
// Adicionar classe .dark no <html> para dark mode
document.documentElement.classList.add('dark')
```

## Uso

```vue
<script setup lang="ts">
import { VeoButton, VeoBadge, VeoCard, VeoIcon } from '@veo/ui'
</script>

<template>
  <VeoButton>Novo Veículo</VeoButton>
  <VeoButton variant="secondary" icon-left="filter" size="sm">Filtros</VeoButton>
  <VeoButton :loading="true">Publicar</VeoButton>

  <VeoBadge label="47" />
  <VeoBadge label="3 ativos" variant="green" dot />
  <VeoBadge label="ON" variant="green" dot size="sm" />

  <VeoCard title="Últimos veículos" action="Ver todos →" color-bar="green">
    <p>conteúdo</p>
  </VeoCard>

  <VeoIcon name="dashboard" />
  <VeoIcon name="leads" :size="20" weight="Bold" />
</template>
```

## Componentes disponíveis

### Primitivos
| Componente      | Descrição                            |
|-----------------|--------------------------------------|
| `VeoIcon`       | Wrapper Solar Icons com ICON_MAP     |
| `VeoSpinner`    | Loading spinner                      |
| `VeoBadge`      | Badge e Badge Small (Figma)          |
| `VeoButton`     | Botão com variantes e ícones         |
| `VeoInput`      | Input com label, erro, ícones        |
| `VeoAvatar`     | Avatar com imagem ou iniciais        |
| `VeoDivider`    | Separador horizontal/vertical        |
| `VeoMenuSection`| Cabeçalho de grupo na sidebar        |
| `VeoMenuItem`   | Item de menu com active bar          |
| `VeoSubmenuItem`| Item de submenu com 5 estados        |

### Layout
| Componente | Descrição                                 |
|------------|-------------------------------------------|
| `VeoCard`  | Card com header, slot e color bar         |

## Dark mode

O sistema usa a classe `.dark` no elemento raiz. Todas as CSS vars alternam automaticamente.

## Desenvolvimento local

```bash
pnpm install
pnpm dev      # build em watch mode
pnpm build    # build completo
pnpm typecheck
```
