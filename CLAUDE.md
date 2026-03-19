# CLAUDE.md — @veo/ui Design System
> Fonte da verdade para desenvolvimento. Ler sempre antes de implementar qualquer componente.

---

## Visão geral

`@veo/ui` é um design system independente em Vue 3, consumido pelo Autoveo (SaaS para revendas de veículos) e futuros projetos. Os tokens visuais vêm do Figma via MCP.

---

## Stack obrigatória

| Camada       | Tecnologia                          |
|--------------|-------------------------------------|
| Framework    | Vue 3 `<script setup lang="ts">`    |
| Linguagem    | TypeScript strict mode              |
| Estilização  | Tailwind CSS + preset `@veo/ui/tailwind` |
| Variantes    | `class-variance-authority` — `cva()` |
| Ícones       | `@solar-icons/vue` (peerDependency) |
| Build        | Vite library mode                   |

**Nunca usar React.** O MCP Figma gera React — toda conversão para Vue 3 SFC é obrigatória.

---

## Estrutura do projeto

```
C:\projects\veo-ui\
├── index.ts                          ← barrel principal (todos os exports)
├── package.json                      ← @veo/ui, peerDeps: vue + @solar-icons/vue
├── vite.config.ts                    ← library mode, external: ['vue', '@solar-icons/vue']
├── tsconfig.json                     ← strict, moduleResolution: Bundler
├── CLAUDE.md                         ← este arquivo — fonte da verdade
│
├── src/
│   ├── styles/
│   │   └── globals.css               ← CSS vars :root (light) + .dark
│   │
│   ├── composables/
│   │   └── useId.ts                  ← useVeoId() para acessibilidade
│   │
│   └── components/
│       ├── primitives/
│       │   ├── Icon/                 ✅ VeoIcon — wrapper @solar-icons/vue
│       │   ├── Spinner/              ✅ VeoSpinner
│       │   ├── Badge/                ✅ VeoBadge
│       │   ├── Button/               ✅ VeoButton
│       │   ├── Input/                ✅ VeoInput
│       │   ├── Avatar/               ✅ VeoAvatar
│       │   ├── Divider/              ✅ VeoDivider
│       │   ├── MenuSection/          ✅ VeoMenuSection
│       │   ├── SubmenuItem/          ✅ VeoSubmenuItem
│       │   └── MenuItem/             ✅ VeoMenuItem
│       │
│       └── layout/
│           ├── Card/                 ✅ VeoCard
│           ├── Modal/                ⬜ próximo
│           ├── Drawer/               ⬜ próximo
│           ├── Tooltip/              ⬜ próximo
│           └── Toast/                ⬜ próximo
│
└── tailwind/
    └── preset.ts                     ← todos os tokens do Figma
```

### Estrutura de cada componente

```
ComponentName/
  ComponentName.vue        ← template + lógica
  ComponentName.types.ts   ← interfaces e types (quando necessário)
  index.ts                 ← re-export default + types
```

---

## Prefixo

Todos os componentes exportados com prefixo `Veo`:
`VeoBadge`, `VeoButton`, `VeoCard`, etc.

---

## Tokens Figma → Tailwind

### Cores semânticas — usar sempre nos componentes

```
bg-bg-base / bg-bg-surface / bg-bg-surface2 / bg-bg-surface3 / bg-bg-overlay
text-primary / text-secondary / text-muted / text-disabled / text-brand / text-onBrand
border-default / border-strong / border-brand
bg-brand / bg-brand-hover / bg-brand-subtle
bg-accent / bg-accent-subtle
bg-status-success / bg-status-warning / bg-status-error / bg-status-info
```

**Nunca usar cores primitivas** (ex: `text-blue-500`) nos componentes. Sempre usar tokens semânticos (ex: `text-brand`).

### Tabela de mapeamento completa

| Token Figma                     | Classe Tailwind               |
|---------------------------------|-------------------------------|
| `Backgrounds/bg-surface`        | `bg-bg-surface`               |
| `Backgrounds/bg-overlay`        | `bg-bg-overlay`               |
| `Text/text-primary`             | `text-primary`                |
| `Text/text-muted`               | `text-muted`                  |
| `Text/text-disabled`            | `text-disabled`               |
| `Text/text-brand`               | `text-brand`                  |
| `Brand/brand-default`           | `bg-brand`                    |
| `Borders/border-default`        | `border-default`              |
| `Borders/border-brand`          | `border-brand`                |
| `Transparents/Blue 500 15`      | `bg-blue-500/15`              |
| `Transparents/Green 500 15`     | `bg-green-500/15`             |
| `Transparents/Amber 400 15`     | `bg-amber-400/15`             |
| `Radius/sm = 6px`               | `rounded-sm`                  |
| `Radius/md = 8px`               | `rounded-md`                  |
| `Radius/lg = 12px`              | `rounded-lg`                  |
| `Size/xxxs = 9px` (Mono)        | `text-mono-xxs`               |
| `Size/xxs = 11px` (Mono)        | `text-mono-xs`                |
| `Size/xs = 12px` (Body)         | `text-label-sm` / `text-body-xs` |
| `Size/sm = 14px` (Body)         | `text-body` / `text-label-lg` |
| `Family/Body-UI`                | `font-body` (DM Sans)         |
| `Family/Mono-Data`              | `font-mono` (JetBrains Mono)  |
| `Weight/Regular`                | `font-regular`                |
| `Weight/Medium`                 | `font-medium`                 |
| `Weight/Semi Bold`              | `font-semibold`               |

---

## Ícones — @solar-icons/vue

```vue
<!-- Via nome semântico (ICON_MAP em Icon/Icon.types.ts) -->
<VeoIcon name="dashboard" />
<VeoIcon name="leads" :size="20" weight="Bold" />

<!-- Via nome direto Solar Icons (PascalCase) -->
<VeoIcon icon="Widget5" weight="BoldDuotone" :size="24" />
```

**Props:** `name` | `icon` | `size` (default: 16) | `weight` (default: `'Linear'`) | `color` (default: `'currentColor'`) | `mirrored`

**Pesos disponíveis:** `Linear` · `Bold` · `Outline` · `BoldDuotone` · `LineDuotone` · `Broken`

**Convenção:**
- `Linear` → UI geral, estado default
- `Bold` → estado active, ênfase visual
- Sempre `aria-hidden="true"` em ícones decorativos

`ICON_MAP` vive em `Icon/Icon.types.ts` — adicionar novos ícones aqui ao criar componentes.

---

## Regras de implementação

### 1. Template Vue 3 SFC

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import type { XxxProps } from './Xxx.types'

const props = withDefaults(defineProps<XxxProps>(), {
  // defaults explícitos
})

const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <!-- conteúdo -->
</template>
```

### 2. Variantes SEMPRE com cva

```ts
// ✅ correto
const itemCva = cva(['base-classes'], {
  variants: {
    state: {
      Default: 'text-muted hover:bg-bg-surface2',
      Active:  'bg-blue-500/15 text-brand',
    },
  },
})

// ❌ errado — ternário no template
// :class="state === 'Active' ? 'bg-blue-500/15 text-brand' : 'text-muted'"
```

### 3. Conversão React (Figma MCP) → Vue

| React                          | Vue 3                                  |
|--------------------------------|----------------------------------------|
| `className="..."`              | `:class="..."` ou `class="..."`        |
| `{condition && <El />}`        | `v-if="condition"`                     |
| `{items.map(i => <El />)}`     | `v-for="i in items" :key="i.id"`       |
| `onClick={handler}`            | `@click="handler"`                     |
| `onChange={fn}`                | `@change="fn"` ou `v-model`           |
| `useState`                     | `ref()` / `reactive()`                 |
| `useEffect`                    | `onMounted()` / `watch()`              |

Remover do código final:
- `data-node-id` e `data-name` (artefatos do Figma)
- `fontVariationSettings` (DM Sans via Google Fonts não tem eixos variáveis)

### 4. Acessibilidade mínima obrigatória

- Itens interativos: `role="menuitem"`, `role="button"` ou elemento nativo
- Disabled: `aria-disabled="true"` + `pointer-events-none`
- Active: `aria-current="page"` em navegação
- Ícones decorativos: `aria-hidden="true"` + `focusable="false"`
- Inputs: `<label :for="id">` + `useVeoId()` para IDs únicos
- Erros em inputs: `aria-describedby` + `aria-invalid`

### 5. Dark mode

Toggle via classe `.dark` na raiz do HTML:
```ts
document.documentElement.classList.toggle('dark')
```

As CSS vars de `globals.css` alternam automaticamente. **Não usar `dark:` prefix** no Tailwind em tokens semânticos — eles já resolvem pelo CSS var. Usar `dark:` prefix apenas para cores primitivas quando necessário.

---

## API dos componentes implementados

### VeoIcon
```vue
<VeoIcon name="dashboard" />
<VeoIcon name="leads" :size="20" weight="Bold" />
<VeoIcon icon="Widget5" weight="BoldDuotone" :size="24" />
```

### VeoBadge
```vue
<VeoBadge label="47" />
<VeoBadge label="3 ativos" variant="green" />
<VeoBadge label="5 novos" variant="amber" />
<VeoBadge label="ON" variant="green" dot size="sm" />
<VeoBadge label="Publicado" variant="green" size="sm" />
```
Variantes: `brand` | `green` | `amber` | `red` | `purple` | `gray`
Tamanhos: `md` (11px) | `sm` (9px)

### VeoButton
```vue
<VeoButton>Novo Veículo</VeoButton>
<VeoButton variant="secondary" icon-left="filter" size="sm">Filtros</VeoButton>
<VeoButton variant="ghost" icon-only icon-left="delete" />
<VeoButton :loading="isSubmitting">Publicar</VeoButton>
<VeoButton as="a" href="/estoque" variant="link">Ver todos</VeoButton>
```
Variantes: `primary` | `secondary` | `ghost` | `danger` | `link`
Tamanhos: `xs` (28px) | `sm` (32px) | `md` (38px) | `lg` (44px)

### VeoInput
```vue
<VeoInput v-model="nome" label="Nome" placeholder="João Silva" />
<VeoInput v-model="busca" icon-left="search" placeholder="Buscar..." />
<VeoInput v-model="email" type="email" error="E-mail inválido" />
<VeoInput v-model="obs" hint="Máximo 200 caracteres" />
```

### VeoCard
```vue
<VeoCard title="Últimos veículos" action="Ver todos →" @action="router.push('/estoque')">
  <p>conteúdo no slot padrão</p>
</VeoCard>

<VeoCard color-bar="green" no-padding>
  <!-- conteúdo sem padding interno -->
</VeoCard>
```
`color-bar`: `brand` | `green` | `amber` | `red` | `cyan` | `none`

### VeoMenuItem + VeoSubmenuItem
```vue
<VeoMenuItem label="Dashboard" icon="dashboard" state="Active" />

<VeoMenuItem label="Portais" icon="portais" :has-submenu="true" :open="open" @click="open = !open">
  <template #badge>
    <VeoBadge label="3 ativos" variant="green" size="sm" />
  </template>
</VeoMenuItem>

<VeoSubmenuItem label="OLX Autos" />
<VeoSubmenuItem label="Webmotors" state="Active" />
<VeoSubmenuItem label="+ MercadoLivre" state="Disabled" />
```
Estados `VeoMenuItem`: `Default` | `Active` | `Hover` | `Disabled`
Estados `VeoSubmenuItem`: `Default` | `Active` | `Hover` | `Disabled` | `Disabled Hover`

### VeoAvatar
```vue
<VeoAvatar initials="João Silva" variant="brand" />
<VeoAvatar :src="user.photo" :alt="user.name" size="lg" />
```
Variantes: `brand` | `green` | `amber` | `purple` | `gray`
Tamanhos: `xs` | `sm` | `md` | `lg`

---

## Próximos componentes

### VeoModal
- Overlay escuro (backdrop)
- Container centralizado: `bg-bg-surface`, `rounded-xl`, `shadow-lg`
- Header: título (h4) + botão fechar (VeoIcon)
- Body: slot padrão com `overflow-y-auto`
- Footer: slot opcional com ações
- Comportamento: focus trap, fechar com `Escape`, fechar ao clicar backdrop
- Composable: `useFocusTrap` (criar em `composables/`)
- Props: `open` (v-model), `title`, `size` (`sm`/`md`/`lg`/`full`), `closable`

### VeoDrawer
- Overlay + painel lateral deslizante (direita ou esquerda)
- Transição: `translate-x` + `transition-all duration-300`
- Mesma estrutura header/body/footer do Modal
- Props: `open` (v-model), `title`, `side` (`left`/`right`), `size` (`sm`/`md`/`lg`)

### VeoTooltip
- Wrapper inline
- Tooltip flutuante: `bg-ink-700`, `text-snow`, `rounded-sm`, `shadow-md`
- Posição: `top` | `bottom` | `left` | `right`
- Trigger: hover + focus
- Implementar com CSS puro ou Floating UI
- Props: `content`, `position`, `delay`

### VeoToast
- Portal para body (`<Teleport>`)
- Stack de toasts canto inferior direito
- Variantes: `success` | `warning` | `error` | `info`
- Auto-dismiss com timer + progress bar
- Composable: `useToast()` — store de toasts

---

## Fluxo de trabalho com Figma MCP

1. Selecionar o componente no Figma
2. Chamar `get_design_context` com `clientFrameworks: "vue"` e `clientLanguages: "typescript"`
3. O MCP retorna código React — converter para Vue 3 (tabela acima)
4. Substituir tokens Figma por classes Tailwind do projeto (tabela de tokens)
5. Substituir ícones SVG inline por `<VeoIcon>`
6. Remover `data-node-id` e `data-name`
7. Remover `fontVariationSettings`

---

## Como linkar com o projeto Autoveo

```bash
# Terminal 1 — veo-ui (watch mode)
cd C:\projects\veo-ui
pnpm dev

# Terminal 2 — autoveo (link)
cd C:\projects\veo-ui
pnpm link --global

cd C:\projects\autoveo\apps\admin
pnpm link --global @veo/ui
```

```ts
// autoveo/apps/admin/tailwind.config.ts
import veoPreset from '@veo/ui/tailwind'
export default {
  presets: [veoPreset],
  content: [
    './src/**/*.{vue,ts}',
    './node_modules/@veo/ui/dist/**/*.js',
  ],
}

// autoveo/apps/admin/src/main.ts
import '@veo/ui/styles'
import App from './App.vue'
```

---

## Comandos úteis

```bash
pnpm install       # instalar dependências
pnpm dev           # build em watch mode (desenvolvimento)
pnpm build         # build completo para distribuição
pnpm typecheck     # verificar tipos sem build
```

---

## Checklist antes de commitar um componente

- [ ] Props tipadas em `.types.ts` com JSDoc
- [ ] Defaults explícitos em `withDefaults()`
- [ ] Variantes visuais usando `cva`, não ternários
- [ ] Tokens semânticos, não primitivos (ex: `text-brand` não `text-blue-500`)
- [ ] Ícones via `<VeoIcon>` com `aria-hidden="true"`
- [ ] Acessibilidade: `role`, `aria-*`, `focus-visible`
- [ ] Exportado no `index.ts` do componente e no `index.ts` raiz
- [ ] Funciona em dark mode (classe `.dark` na raiz)
- [ ] Sem `data-node-id` ou `data-name` do Figma
