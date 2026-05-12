# PROMPT — Modo Código | @veo/ui Design System (Completo)
## Versão 2 — inclui páginas, tabelas, cards de dados e todos os elementos de UI

> **Histórico (pré-0.2):** este documento descreve o escopo original com componentes nomeados para o produto **Autoveo** e pasta `product/`. A partir da **v0.2**, o pacote é vertical-agnóstico: use [`ROADMAP.md`](ROADMAP.md) e `src/components/patterns/` como referência de API.

---

## 1. Contexto e stack

Projeto: `@veo/ui` em `C:\projects\veo-ui`
Produto consumidor (legado do prompt): **Autoveo** — SaaS para revendas de veículos

| Camada | Tecnologia |
|---|---|
| Framework | Vue 3 `<script setup lang="ts">` |
| Estilização | Tailwind CSS + preset `@veo/ui/tailwind` |
| Variantes | `class-variance-authority` (cva) |
| Ícones | `@solar-icons/vue` via `VeoIcon` |
| Build | Vite library mode |

**Nunca React. Sempre Vue 3 SFC.**

---

## 2. Status atual dos componentes

### ✅ Camada 1 — Primitivos (prontos)
```
VeoIcon · VeoSpinner · VeoBadge · VeoButton · VeoInput
VeoAvatar · VeoDivider · VeoMenuSection · VeoMenuItem · VeoSubmenuItem
```

### ✅ Camada 2 — Layout (parcial)
```
VeoCard ✅
VeoModal ⬜ · VeoDrawer ⬜ · VeoTooltip ⬜ · VeoToast ⬜
VeoPopover ⬜ · VeoSidebar ⬜ · VeoTopbar ⬜
```

### ⬜ Camada 3 — Formulários
```
VeoSelect · VeoCheckbox · VeoToggle · VeoRadioGroup
VeoTextarea · VeoDatePicker · VeoFileUpload · VeoColorPicker
```

### ⬜ Camada 4 — Data Display
```
VeoTable · VeoPagination · VeoEmptyState · VeoSkeleton
VeoStatsCard · VeoKpiCard · VeoDataList · VeoTimeline
```

### ⬜ Componentes específicos do produto Autoveo
```
VehicleCard · LeadCard · PortalCard · ThemeCard
VehicleForm · LeadTimeline · PortalStatusRow
```

---

## 3. Tokens Figma → Tailwind

### Cores semânticas (usar sempre estas nos componentes)
```
bg-bg-base · bg-bg-surface · bg-bg-surface2 · bg-bg-surface3 · bg-bg-overlay
text-primary · text-secondary · text-muted · text-disabled · text-brand · text-onBrand
border-default · border-strong · border-brand
bg-brand · bg-brand-hover · bg-brand-subtle
bg-accent · bg-accent-subtle
bg-status-success · bg-status-warning · bg-status-error · bg-status-info
```

### Mapeamento Figma → Tailwind
```
Transparents/Blue 500 15   → bg-blue-500/15
Transparents/Green 500 15  → bg-green-500/15
Transparents/Amber 400 15  → bg-amber-400/15
Radius/sm = 6px            → rounded-sm
Radius/md = 8px            → rounded-md
Radius/lg = 12px           → rounded-lg
Size/xxxs = 9px            → text-mono-xxs
Size/xxs  = 11px           → text-mono-xs
Size/xs   = 12px           → text-label-sm / text-body-xs
Size/sm   = 14px           → text-body / text-label-lg
Family/Body-UI             → font-body (DM Sans)
Family/Mono-Data           → font-mono (JetBrains Mono)
Weight/Medium              → font-medium
Weight/Semi Bold           → font-semibold
```

**Regra:** nunca usar primitivos (`text-blue-500`) nos componentes. Sempre semânticos (`text-brand`).

---

## 4. Ícones — @solar-icons/vue

```vue
<VeoIcon name="dashboard" />                     <!-- via ICON_MAP -->
<VeoIcon name="leads" :size="20" />
<VeoIcon icon="Widget5" weight="Bold" />         <!-- nome direto Solar -->
```

Props: `name` | `icon` | `size=16` | `weight='Linear'` | `color='currentColor'` | `mirrored`
Pesos: `Linear` (default UI) · `Bold` (estados ativos) · `BoldDuotone` (destaques visuais)

---

## 5. Regras de implementação

### Template padrão
```vue
<script setup lang="ts">
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import type { XxxProps } from './Xxx.types'

const props = withDefaults(defineProps<XxxProps>(), { /* defaults */ })
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template><!-- ... --></template>
```

### Variantes SEMPRE com cva
```ts
const myCva = cva(['base'], {
  variants: { variant: { primary: 'bg-brand text-onBrand', ghost: 'bg-transparent text-muted' } }
})
// NUNCA: :class="variant === 'primary' ? '...' : '...'"
```

### Acessibilidade obrigatória
- Interativos: `role` nativo ou `role="button"/"menuitem"`
- Disabled: `aria-disabled="true"` + `pointer-events-none`
- Active: `aria-current="page"`
- Ícones decorativos: `aria-hidden="true"`
- Inputs: `<label :for="id">` + `useVeoId()`

---

## 6. Specs dos próximos componentes

---

### VeoModal
```
Arquivo: src/components/layout/Modal/Modal.vue

Props:
  open: boolean (v-model)
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'full'  (padrão: 'md')
  closable?: boolean                    (padrão: true)

Emits: close: []

Estrutura HTML:
  <Teleport to="body">
    <!-- Overlay -->
    <div class="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4"
         @click.self="closable && emit('close')">
      <!-- Container -->
      <div class="bg-bg-surface border border-default rounded-xl shadow-lg w-full flex flex-col"
           :class="sizeMap[size]"
           role="dialog" :aria-label="title" aria-modal="true">

        <!-- Header: título + botão fechar -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-default shrink-0">
          <h2 class="font-display font-bold text-h5 text-primary">{{ title }}</h2>
          <VeoButton v-if="closable" variant="ghost" icon-only icon-left="close" size="sm"
                     @click="emit('close')" aria-label="Fechar" />
        </div>

        <!-- Body: slot com overflow -->
        <div class="flex-1 overflow-y-auto px-6 py-5"><slot /></div>

        <!-- Footer: slot opcional com ações -->
        <div v-if="$slots.footer"
             class="flex items-center justify-end gap-3 px-6 py-4 border-t border-default shrink-0">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>

Tamanhos:
  sm:   max-w-sm  max-h-[80vh]
  md:   max-w-lg  max-h-[80vh]
  lg:   max-w-2xl max-h-[90vh]
  full: max-w-full h-full rounded-none

Comportamentos:
  - fechar com Escape (onKeydown no documento)
  - focus trap (composable useFocusTrap)
  - scroll dentro do body, não da página
  - transição: scale-95 opacity-0 → scale-100 opacity-100, duration-200

Composable obrigatório: src/composables/useFocusTrap.ts
  - ao abrir: focar o primeiro elemento focável dentro do modal
  - Tab/Shift+Tab: circular dentro do modal
  - ao fechar: retornar foco ao elemento que abriu
```

---

### VeoDrawer
```
Arquivo: src/components/layout/Drawer/Drawer.vue

Props:
  open: boolean (v-model)
  title?: string
  side?: 'right' | 'left'  (padrão: 'right')
  size?: 'sm' | 'md' | 'lg' (padrão: 'md')
  closable?: boolean

Estrutura:
  - Mesmo overlay do Modal (bg-ink-950/60)
  - Painel lateral: fixed, top-0, bottom-0, side-0
  - Transição: translateX(100%) → translateX(0) para right
                translateX(-100%) → translateX(0) para left
  - Mesma estrutura de header/body/footer do Modal

Tamanhos:
  sm: w-80   (320px)
  md: w-96   (384px)
  lg: w-[480px]
```

---

### VeoToast
```
Arquivo: src/components/layout/Toast/Toast.vue
Composable: src/composables/useToast.ts

Composable API:
  const { toast } = useToast()
  toast.success('Veículo publicado com sucesso!')
  toast.error('Erro ao publicar. Tente novamente.')
  toast.warning('Portais com lentidão detectada.')
  toast.info('3 leads novos aguardam revisão.')

Tipos: 'success' | 'warning' | 'error' | 'info'

Estrutura:
  <Teleport to="body">
    <div class="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full">
      <TransitionGroup name="toast">
        <div v-for="t in toasts" :key="t.id"
             class="flex items-start gap-3 p-4 rounded-lg border shadow-lg bg-bg-surface"
             :class="variantClass[t.type]">
          <VeoIcon :name="iconMap[t.type]" :size="18" weight="Bold" />
          <div class="flex-1 min-w-0">
            <p class="text-label font-medium text-primary">{{ t.title }}</p>
            <p v-if="t.body" class="text-body-xs text-muted mt-0.5">{{ t.body }}</p>
          </div>
          <!-- Progress bar -->
          <div class="absolute bottom-0 left-0 h-[2px] rounded-b-lg bg-current opacity-30"
               :style="`width: ${t.progress}%; transition: width linear`" />
        </div>
      </TransitionGroup>
    </div>
  </Teleport>

useToast store (Pinia ou ref global):
  interface Toast {
    id: string
    type: 'success' | 'warning' | 'error' | 'info'
    title: string
    body?: string
    duration: number    // ms, padrão 4000
    progress: number    // 100 → 0 durante duration
  }

Auto-dismiss com requestAnimationFrame atualizando progress.
```

---

### VeoTooltip
```
Arquivo: src/components/layout/Tooltip/Tooltip.vue

Props:
  content: string
  position?: 'top' | 'bottom' | 'left' | 'right'  (padrão: 'top')
  delay?: number  (ms, padrão: 300)

Uso (wrapper):
  <VeoTooltip content="Publicar nos portais">
    <VeoButton icon-only icon-left="portais" />
  </VeoTooltip>

Estrutura:
  <div class="relative inline-flex" @mouseenter="show" @mouseleave="hide" @focusin="show" @focusout="hide">
    <slot />
    <Transition name="tooltip">
      <div v-if="visible" role="tooltip"
           class="absolute z-50 px-2 py-1 text-mono-xs font-mono text-white
                  bg-ink-700 rounded-sm shadow-sm whitespace-nowrap pointer-events-none"
           :class="positionClass">
        {{ content }}
        <div class="absolute w-1.5 h-1.5 bg-ink-700 rotate-45" :class="arrowClass" />
      </div>
    </Transition>
  </div>

Posições (positionClass + arrowClass):
  top:    bottom: calc(100% + 6px); left: 50%; -translate-x-1/2
  bottom: top: calc(100% + 6px);   left: 50%; -translate-x-1/2
  left:   right: calc(100% + 6px); top: 50%;  -translate-y-1/2
  right:  left: calc(100% + 6px);  top: 50%;  -translate-y-1/2
```

---

### VeoSelect
```
Arquivo: src/components/forms/Select/Select.vue

Props:
  modelValue: string | string[] | null
  options: Array<{ label: string; value: string; disabled?: boolean }>
  multiple?: boolean
  searchable?: boolean
  placeholder?: string
  label?: string
  error?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'

Estrutura:
  - Trigger: igual ao VeoInput (mesmo height/padding/border)
  - Dropdown: absolute, z-10, bg-bg-surface, border-default, rounded-md, shadow-md
  - Search input no topo (se searchable)
  - Lista de opções: hover bg-bg-surface2, active bg-blue-500/15 text-brand
  - Checkmark (VeoIcon check) nos itens selecionados
  - Fechar ao clicar fora (onClickOutside)
  - Transição: fade + translateY(-4px)
```

---

### VeoToggle
```
Arquivo: src/components/forms/Toggle/Toggle.vue

Props:
  modelValue: boolean
  label?: string
  description?: string
  disabled?: boolean
  size?: 'sm' | 'md'

Estrutura:
  <button role="switch" :aria-checked="modelValue" :class="trackClass" @click="toggle">
    <span :class="['block rounded-full bg-white shadow-sm transition-transform', thumbClass]" />
  </button>

Tamanhos:
  sm: track w-8 h-4  · thumb size-3  · translate-x-4
  md: track w-11 h-6 · thumb size-5  · translate-x-5

Estado on:  bg-brand
Estado off: bg-bg-surface3
```

---

### VeoCheckbox
```
Arquivo: src/components/forms/Checkbox/Checkbox.vue

Props:
  modelValue: boolean | 'indeterminate'
  label?: string
  description?: string
  disabled?: boolean

Estrutura:
  <label class="flex items-start gap-2.5 cursor-pointer">
    <div class="relative size-4 mt-0.5 shrink-0">
      <input type="checkbox" class="sr-only" :checked="modelValue === true" />
      <!-- Custom box: border-default → bg-brand border-brand quando checked -->
      <div :class="boxClass">
        <VeoIcon v-if="modelValue === true" icon="Check" :size="10" color="white" />
        <span v-if="modelValue === 'indeterminate'" class="block w-2 h-0.5 bg-white rounded" />
      </div>
    </div>
    <div>
      <span class="text-label font-medium text-primary">{{ label }}</span>
      <p v-if="description" class="text-body-xs text-muted">{{ description }}</p>
    </div>
  </label>
```

---

### VeoTextarea
```
Arquivo: src/components/forms/Textarea/Textarea.vue

Props:
  modelValue: string
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  rows?: number  (padrão: 4)
  maxlength?: number
  resize?: 'none' | 'vertical' | 'both'  (padrão: 'vertical')
  disabled?: boolean

Diferença do Input: textarea nativo, contador de chars se maxlength definido.
```

---

### VeoTable
```
Arquivo: src/components/data/Table/Table.vue

Props:
  columns: TableColumn[]     // definição das colunas
  rows: Record<string, any>[] // dados
  loading?: boolean
  empty?: boolean
  selectable?: boolean       // checkboxes de seleção
  sortable?: boolean
  sortKey?: string
  sortDir?: 'asc' | 'desc'

Emits:
  sort: [key: string, dir: 'asc' | 'desc']
  select: [rows: any[]]
  rowClick: [row: any]

interface TableColumn {
  key: string
  label: string
  width?: string       // ex: '120px' ou 'auto'
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  render?: (value: any, row: any) => string   // slot preferido
}

Estrutura:
  <div class="w-full overflow-x-auto">
    <table class="w-full border-collapse text-body font-body">
      <thead>
        <tr class="border-b border-default">
          <th v-if="selectable" ...><VeoCheckbox /></th>
          <th v-for="col in columns"
              class="px-4 py-3 text-left text-label-sm font-semibold text-muted
                     border-b border-default bg-bg-surface sticky top-0">
            <!-- Sort indicator se col.sortable -->
          </th>
        </tr>
      </thead>
      <tbody>
        <!-- VeoSkeleton se loading -->
        <!-- VeoEmptyState se empty -->
        <tr v-for="row in rows"
            class="border-b border-default hover:bg-bg-surface2 transition-colors cursor-default"
            :class="selectedRows.includes(row) ? 'bg-blue-500/5' : ''">
          <td v-if="selectable"><VeoCheckbox /></td>
          <td v-for="col in columns" class="px-4 py-3">
            <slot :name="`cell-${col.key}`" :value="row[col.key]" :row="row">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <VeoPagination v-if="pagination" ... />
```

---

### VeoPagination
```
Arquivo: src/components/data/Pagination/Pagination.vue

Props:
  total: number          // total de registros
  perPage: number        // registros por página
  currentPage: number    // página atual (v-model)
  maxVisible?: number    // máx botões visíveis (padrão: 5)

Emits: update:currentPage: [page: number]

Estrutura:
  <nav class="flex items-center gap-1" aria-label="Paginação">
    <!-- Anterior -->
    <VeoButton variant="ghost" size="sm" icon-only icon-left="chevronLeft" :disabled="currentPage === 1" />
    <!-- Páginas numéricas + ellipsis -->
    <button v-for="page in visiblePages" ...>
    <!-- Próxima -->
    <VeoButton variant="ghost" size="sm" icon-only icon-left="chevronRight" :disabled="currentPage === totalPages" />
  </nav>
  <!-- Info: "Mostrando 1-20 de 47 resultados" -->
  <p class="text-body-xs text-muted font-mono">...</p>
```

---

### VeoEmptyState
```
Arquivo: src/components/data/EmptyState/EmptyState.vue

Props:
  icon?: string           // nome Solar
  title: string
  description?: string
  action?: string         // label do botão CTA
  actionVariant?: ButtonVariant

Emits: action: []

Estrutura:
  <div class="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center">
    <div class="size-16 rounded-2xl bg-bg-surface2 border border-default
                flex items-center justify-center">
      <VeoIcon :name="icon ?? 'estoque'" :size="28" class="text-muted" />
    </div>
    <div>
      <h3 class="font-display font-bold text-h5 text-primary mb-1">{{ title }}</h3>
      <p class="text-body text-muted max-w-xs">{{ description }}</p>
    </div>
    <VeoButton v-if="action" :variant="actionVariant ?? 'primary'" @click="emit('action')">
      {{ action }}
    </VeoButton>
  </div>
```

---

### VeoSkeleton
```
Arquivo: src/components/data/Skeleton/Skeleton.vue

Props:
  variant?: 'text' | 'rect' | 'circle' | 'card' | 'table-row'
  width?: string     (padrão: '100%')
  height?: string    (padrão: depende do variant)
  lines?: number     (para variant='text', padrão: 3)
  count?: number     (repete N vezes o skeleton)

Base: bg-bg-surface2 animate-pulse rounded-md

Variantes:
  text:      série de rects com widths variadas (última linha mais curta)
  rect:      único bloco com w e h configuráveis
  circle:    rounded-full
  card:      rect grande + linhas de texto embaixo
  table-row: células horizontais separadas por gap

Sempre com aria-busy="true" e aria-label="Carregando..."
```

---

### VeoStatsCard / VeoKpiCard
```
Arquivo: src/components/data/StatsCard/StatsCard.vue

Props:
  label: string
  value: string | number
  change?: number           // % de mudança (positivo = verde, negativo = vermelho)
  changePeriod?: string     // ex: "vs. mês anterior"
  icon?: string
  iconVariant?: 'brand' | 'green' | 'amber' | 'red' | 'cyan'
  colorBar?: boolean        // barra de cor no bottom (herda do VeoCard)
  loading?: boolean

Estrutura (dentro do VeoCard):
  <VeoCard>
    <div class="flex items-start justify-between mb-3">
      <!-- Ícone com fundo colorido -->
      <div class="size-9 rounded-lg flex items-center justify-center" :class="iconBgMap[iconVariant]">
        <VeoIcon :name="icon" :size="18" />
      </div>
      <!-- Trend badge -->
      <VeoBadge v-if="change !== undefined"
                :label="`${change > 0 ? '+' : ''}${change}%`"
                :variant="change > 0 ? 'green' : 'red'"
                size="sm" />
    </div>
    <!-- Valor KPI -->
    <div class="font-display font-black text-kpi-lg text-primary leading-none mb-1">
      {{ formattedValue }}
    </div>
    <p class="text-body-xs text-muted">{{ label }}</p>
    <p v-if="changePeriod" class="text-mono-xxs text-disabled font-mono mt-1">{{ changePeriod }}</p>
  </VeoCard>
```

---

### VeoDataList
```
Arquivo: src/components/data/DataList/DataList.vue

Uso: lista de leads, conversas, atividades — itens com avatar, info e metadado.

Props:
  items: DataListItem[]
  loading?: boolean
  emptyTitle?: string
  emptyDescription?: string

interface DataListItem {
  id: string
  title: string
  subtitle?: string
  meta?: string          // ex: "5 min atrás", "R$ 148.900"
  badge?: string         // texto do badge
  badgeVariant?: BadgeVariant
  avatar?: string        // src da imagem
  avatarInitials?: string
  avatarVariant?: AvatarVariant
}

Estrutura:
  <div v-if="loading"><VeoSkeleton variant="table-row" :count="5" /></div>
  <VeoEmptyState v-else-if="!items.length" />
  <ul v-else class="divide-y divide-border-default">
    <li v-for="item in items" :key="item.id"
        class="flex items-center gap-3 px-4 py-3 hover:bg-bg-surface2 transition-colors cursor-default">
      <VeoAvatar :src="item.avatar" :initials="item.avatarInitials" :variant="item.avatarVariant" size="sm" />
      <div class="flex-1 min-w-0">
        <p class="text-label font-medium text-primary truncate">{{ item.title }}</p>
        <p class="text-body-xs text-muted truncate">{{ item.subtitle }}</p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <VeoBadge v-if="item.badge" :label="item.badge" :variant="item.badgeVariant" size="sm" />
        <span class="font-mono text-mono-xxs text-disabled">{{ item.meta }}</span>
      </div>
    </li>
  </ul>
```

---

## 7. Componentes específicos do Autoveo

### VehicleCard
```
Localização: src/components/product/VehicleCard/VehicleCard.vue
(pasta product/ — não é genérica, é específica do Autoveo)

Props:
  id: string
  name: string              // ex: "Toyota Corolla XEi 2.0"
  year: number
  km: number
  price: number
  transmission: 'Manual' | 'Automático' | 'CVT'
  status: 'published' | 'pending' | 'draft' | 'sold'
  portals?: number          // quantos portais publicado
  image?: string
  selected?: boolean

Emits: click: [id: string] · edit: [id: string] · delete: [id: string]

Status → VeoBadge:
  published → green  "Publicado"
  pending   → amber  "Ag. publicação"
  draft     → gray   "Rascunho"
  sold      → blue   "Vendido"

Estrutura:
  <div class="bg-bg-surface border border-default rounded-md overflow-hidden
              hover:border-strong transition-colors cursor-pointer"
       :class="selected ? 'ring-2 ring-brand' : ''"
       @click="emit('click', id)">
    <!-- Thumb da imagem -->
    <div class="h-36 bg-bg-surface2 flex items-center justify-center relative">
      <img v-if="image" :src="image" class="size-full object-cover" />
      <VeoIcon v-else name="vehicle" :size="40" class="text-disabled" />
      <div class="absolute top-2 right-2"><VeoBadge :label="statusLabel" :variant="statusVariant" size="sm" /></div>
    </div>
    <!-- Info -->
    <div class="p-3">
      <p class="font-body font-semibold text-body text-primary truncate mb-1">{{ name }}</p>
      <div class="flex items-center gap-2 text-mono-xxs font-mono text-muted mb-2">
        <span>{{ year }}</span>
        <span>·</span>
        <span>{{ formatKm(km) }}</span>
        <span>·</span>
        <span>{{ transmission }}</span>
      </div>
      <div class="flex items-center justify-between">
        <span class="font-display font-black text-h5 text-brand">{{ formatPrice(price) }}</span>
        <span class="text-mono-xxs text-muted font-mono">{{ portals }} portais</span>
      </div>
    </div>
  </div>
```

---

### LeadCard
```
Props:
  id: string · name: string · vehicle: string · source: LeadSource
  time: string · status: 'new' | 'contacted' | 'qualified' | 'lost'
  channel: 'whatsapp' | 'olx' | 'webmotors' | 'site' | 'icarros'

LeadSource → ícone + cor:
  whatsapp   → ChatRoundDots, green
  olx        → Globe, amber
  webmotors  → Globe, blue
  site       → Monitor, cyan
  icarros    → Globe, purple
```

---

### PortalCard
```
Props:
  name: string · slug: 'olx' | 'webmotors' | 'icarros' | 'mercadolivre'
  status: 'active' | 'error' | 'inactive'
  activeListings: number · lastSync?: string

Status → VeoBadge:
  active   → green  "Ativo"
  error    → red    "Erro de sync"
  inactive → gray   "Inativo"
```

---

## 8. Estrutura de páginas

### Layout base de toda página
```vue
<!-- apps/admin/src/layouts/Default.vue -->
<template>
  <div class="flex h-screen overflow-hidden bg-bg-base">
    <!-- Sidebar fixa -->
    <VeoSidebar />

    <!-- Conteúdo principal -->
    <div class="flex flex-col flex-1 min-w-0 overflow-hidden">
      <VeoTopbar />
      <main class="flex-1 overflow-y-auto p-6">
        <router-view />
      </main>
    </div>
  </div>
  <!-- Toast portal -->
  <VeoToast />
</template>
```

### VeoSidebar (composta pelos primitivos existentes)
```vue
<template>
  <aside class="w-[260px] h-screen flex flex-col shrink-0 bg-bg-overlay border-r border-default overflow-y-auto">
    <!-- Logo -->
    <div class="h-16 flex items-center px-5 border-b border-default shrink-0">
      <img src="/logo-autoveo.svg" class="h-8" alt="Autoveo" />
    </div>

    <!-- Nav -->
    <nav class="flex-1 p-3 flex flex-col gap-1">
      <VeoMenuSection text="GESTÃO" />
      <VeoMenuItem label="Dashboard" icon="dashboard" :state="active('dashboard')" @click="go('dashboard')" />
      <VeoMenuItem label="Estoque" icon="estoque" :state="active('estoque')" @click="go('estoque')">
        <template #badge><VeoBadge :label="String(counts.estoque)" size="sm" /></template>
      </VeoMenuItem>
      <!-- ... -->
    </nav>

    <!-- Footer: user card -->
    <div class="p-3 border-t border-default shrink-0">
      <div class="flex items-center gap-2.5 p-2 rounded-sm hover:bg-bg-surface2 cursor-pointer">
        <VeoAvatar :initials="user.name" variant="brand" size="sm" />
        <div class="flex-1 min-w-0">
          <p class="text-label font-medium text-primary truncate">{{ user.name }}</p>
          <p class="text-mono-xxs text-disabled font-mono">{{ plan }}</p>
        </div>
        <VeoIcon name="configuracoes" :size="16" class="text-muted" />
      </div>
    </div>
  </aside>
</template>
```

### Página de Estoque
```vue
<template>
  <div>
    <!-- Page header -->
    <div class="flex items-start justify-between mb-6">
      <div>
        <h1 class="font-display font-black text-h2 text-primary">Estoque</h1>
        <p class="text-body text-muted">47 veículos ativos</p>
      </div>
      <div class="flex gap-2">
        <VeoButton variant="ghost" icon-left="filter" size="sm">Filtros</VeoButton>
        <VeoButton icon-left="add">Novo Veículo</VeoButton>
      </div>
    </div>

    <!-- Filters bar -->
    <div class="flex gap-2 mb-4 flex-wrap">
      <VeoInput v-model="search" icon-left="search" placeholder="Buscar por modelo, placa..." class="max-w-xs" />
      <VeoSelect v-model="statusFilter" :options="statusOptions" placeholder="Status" />
      <VeoSelect v-model="transmissionFilter" :options="transmissionOptions" placeholder="Câmbio" />
    </div>

    <!-- View toggle: grid / table -->
    <div class="flex gap-1 mb-4">
      <VeoButton :variant="view === 'grid' ? 'secondary' : 'ghost'" size="sm" icon-only icon-left="dashboard" @click="view = 'grid'" />
      <VeoButton :variant="view === 'table' ? 'secondary' : 'ghost'" size="sm" icon-only icon-left="relatorios" @click="view = 'table'" />
    </div>

    <!-- Grid view -->
    <div v-if="view === 'grid'" class="grid grid-cols-2 xl:grid-cols-3 gap-4">
      <VeoSkeleton v-if="loading" variant="card" :count="6" />
      <VehicleCard v-else v-for="v in vehicles" :key="v.id" v-bind="v" @click="openVehicle" />
      <VeoEmptyState v-if="!loading && !vehicles.length" title="Nenhum veículo" description="Cadastre seu primeiro veículo." action="Cadastrar" @action="openForm" />
    </div>

    <!-- Table view -->
    <VeoTable v-if="view === 'table'" :columns="columns" :rows="vehicles" :loading="loading"
              selectable sortable @sort="handleSort" @row-click="openVehicle">
      <template #cell-status="{ value }">
        <VeoBadge :label="statusLabel[value]" :variant="statusVariant[value]" size="sm" />
      </template>
      <template #cell-price="{ value }">
        <span class="font-mono text-mono-sm text-brand">{{ formatPrice(value) }}</span>
      </template>
    </VeoTable>

    <!-- Pagination -->
    <VeoPagination v-model:current-page="page" :total="total" :per-page="20" class="mt-4" />

    <!-- Modal de cadastro/edição -->
    <VeoModal v-model:open="showForm" title="Cadastrar Veículo" size="lg">
      <VehicleForm @save="handleSave" />
      <template #footer>
        <VeoButton variant="ghost" @click="showForm = false">Cancelar</VeoButton>
        <VeoButton @click="submitForm">Salvar Veículo</VeoButton>
      </template>
    </VeoModal>
  </div>
</template>
```

---

## 9. Checklist antes de commitar

- [ ] Props tipadas com JSDoc e defaults explícitos
- [ ] Variantes com `cva`, não ternários
- [ ] Tokens semânticos (`text-brand`, não `text-blue-500`)
- [ ] `<VeoIcon aria-hidden="true">` em ícones decorativos
- [ ] `role`, `aria-*` corretos em interativos
- [ ] Funciona com `.dark` na raiz
- [ ] Exportado em `index.ts` do componente e no barrel raiz (`index.ts`)
- [ ] Sem `data-node-id` do Figma no código final

---

## 10. Ordem de implementação recomendada

```
Semana 1: VeoModal → VeoDrawer → VeoToast → VeoTooltip
Semana 2: VeoToggle → VeoCheckbox → VeoSelect → VeoTextarea
Semana 3: VeoTable → VeoPagination → VeoEmptyState → VeoSkeleton
Semana 4: VeoStatsCard → VeoKpiCard → VeoDataList → VeoSidebar + VeoTopbar
Semana 5: VehicleCard → LeadCard → PortalCard → páginas completas
```
