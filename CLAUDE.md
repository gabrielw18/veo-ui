# @veo/ui — Guia de Desenvolvimento

> Fonte única de verdade para convenções, padrões e regras do design system.
> **Leia antes de criar qualquer componente.**

---

## Quality Gates (obrigatórios)

### Antes de qualquer commit

O husky executa automaticamente no pre-commit:
1. **`npx lint-staged`** — ESLint com `--fix` nos arquivos `.ts` e `.vue` staged.
2. **`npm run type-check`** — `vue-tsc --noEmit` em todo o projeto.

### Antes de abrir PR

```bash
npm run validate:quick   # lint + type-check + test (uso diário)
npm run validate         # validate:quick + build (obrigatório antes de PR)
```

### CI (GitHub Actions — `.github/workflows/ci.yml`)

Job **`verify`**: install → lint → type-check → test → build.
Job **`publish-check`** (só em `main`): build + `npm publish --dry-run`.

### Após editar código (assistentes)

- Chamar **`read_lints`** nos arquivos alterados antes de concluir.
- Respeitar `import/order`: tipos locais (`./`) antes de externos quando ambos ficam no grupo `type`.
- Respeitar `vue/attributes-order`: `:id` e atributos de binding antes de diretivas como `v-maska`.

---

## Stack

| Ferramenta | Versão | Uso |
|---|---|---|
| Vue 3 | `^3.5` | `<script setup>` + Composition API |
| TypeScript | `^5.7` | strict mode |
| Vite | `^6` | dev server + build |
| SCSS | via `sass` | estilização exclusiva dos componentes |
| Tailwind CSS | `^3.4` | apenas no playground/layout dev |
| @solar-icons/vue | `latest` | biblioteca de ícones padrão |
| chart.js + vue-chartjs | opcional (peers) | `VeoBarChart` / `VeoLineChart` / `VeoAreaChart` — o app instala quando usar gráficos |
| imask + vue-imask | `^7.6` (deps do pacote) | `VeoInput`: máscara opcional via prop `mask` (`FactoryOpts`); ver [guia IMask](https://imask.js.org/guide.html) |
| ESLint | `^9` | flat config + typescript-eslint + eslint-plugin-vue + eslint-plugin-import |
| Vitest + `@vitest/browser-playwright` | `^4` | `npm run test` — testes Storybook no browser; na primeira máquina rode `npx playwright install` |

---

## Neutralidade de domínio

API pública (`src/index.ts`), valores default de props e stories principais são **vertical-agnósticos**: não prescrevem negócio específico (ex.: veículos, imóveis, saúde). Cenários de produto ficam no app consumidor; exemplos compostos podem ir em `patterns/_recipes/` (somente Storybook).

## Idioma: código em inglês, texto de UI no bundle de locale

**Todo identificador é em inglês** — nomes de componente, props, tipos, emits, slots, variáveis, funções, classes CSS e arquivos. `TextareaProps`, `helperText`, `showCount`, não `PropsDeTextarea` nem `textoDeAjuda`. Vale inclusive para valores de enum de prop (`'default' | 'error' | 'success'`).

Isso é **independente** do idioma do produto: o app consumidor é pt-BR, a biblioteca não. Um design system é consumido por mais de um app e por gente que não fala português; API em português trava a reutilização e mistura duas camadas.

**Texto que o usuário lê nunca é identificador** — vem do bundle de locale (`useVeoLocale().t('chave')`), com pt-BR como default embutido. Nunca hardcoded no componente. O guard `src/locale/no-hardcoded-strings.test.ts` trava a regressão.

Comentário e documentação (este arquivo, `.cursor/rules/`, comentários de código) seguem em **pt-BR** — são para o time, não para a API.

---

## Estrutura de pastas

```
src/
├── components/
│   ├── primitives/     ← átomos: Button, Badge, Icon, IconBox, Avatar…
│   │   └── Button/
│   │       ├── Button.vue        ← script + template + <style lang="scss">
│   │       ├── Button.types.ts   ← tipos locais do componente
│   │       └── index.ts          ← re-export público
│   ├── forms/          ← campos de formulário: Input (`mask` / `maskModel` opcionais, vue-imask)
│   │   └── Input/
│   │       ├── Input.vue
│   │       ├── Input.types.ts
│   │       ├── Input.stories.ts
│   │       └── index.ts
│   ├── ui/             ← componentes de interface: MenuItem, Dropdown, Tooltip…
│   │   └── MenuItem/
│   │       ├── MenuItem.vue
│   │       ├── MenuItem.types.ts
│   │       ├── MenuItem.stories.ts
│   │       └── index.ts
│   ├── layout/         ← moléculas/organismos: Card, Modal, Drawer, Toast…
│   │   └── Card/
│   │       ├── Card.vue
│   │       └── index.ts
│   └── patterns/      ← composições reutilizáveis com slots (ListingCard, InquiryCard…)
│       └── ListingCard/
│           ├── ListingCard.vue
│           ├── ListingCard.types.ts
│           ├── ListingCard.stories.ts
│           └── index.ts
├── composables/        ← lógica reutilizável (useModal, useToast…)
├── constants/          ← enums e constantes (Variant, Size…)
├── types/              ← tipos TypeScript globais e compartilhados
└── styles/
    ├── _variables.scss   ← design tokens + pontos de override (!default)
    ├── _typography.scss  ← mixins de text styles do Figma
    ├── _mixins.scss      ← mixins utilitários (focus, truncate, flex…)
    ├── _theme.scss       ← template para projetos consumidores customizarem
    └── globals.scss      ← reset + @tailwind (só importado em main.ts)
```

### VeoInput e IMask

- Sem `mask`: renderiza `<input>` nativo.
- Com `mask`: passa um `FactoryOpts` do pacote [`imask`](https://imask.js.org/guide.html) (ex.: `{ mask: '(00) 00000-0000', lazy: true }`); por baixo usa `vue-imask` (`IMaskComponent`).
- `maskModel` (`'masked'` \| `'unmasked'` \| `'typed'`, default `masked`): define o que o `v-model` reflete quando há máscara.
- Story **`WithPatternMask`** documenta um exemplo no Storybook.

---


## Regra de comentários

**Não comente o que o código já diz.** Comentários existem para explicar *por quê*, não *o quê*.

```ts
// ❌ Óbvio — remover
/** Visual color variant of the badge. */
variant?: BadgeVariant

// ❌ Óbvio — remover
showBullet?: boolean // shows or hides the bullet

// ✅ Não-óbvio — manter
// Primitives são intencionalmente single-word (Badge, Button…)
'vue/multi-word-component-names': 'off'

// ✅ Exceção ao token scale — manter
font-size: 0.8125rem; // 13px — fora do token scale (xs=12, sm=14)
```

Regra prática: se um dev experiente lê a linha e a mensagem é redundante, delete o comentário.

---

## Estrutura de um `.vue`

A ordem dos blocos é obrigatória e enforçada pelo ESLint (`vue/block-order`):

```vue
<script setup lang="ts">
// 1. Vue core
import { computed, ref } from 'vue'

// 2. Externos (pacotes npm)
import { SomeIcon } from '@solar-icons/vue'

// 3. Internos (@/…)
import { VeoButton } from '@/components/primitives/Button'

// 4. Locais (./…)
import type { BadgeProps } from './Badge.types'

// lógica do componente
</script>

<template>
  <!-- markup -->
</template>

<style lang="scss">
/* estilos inline — sem @use, variáveis e mixins injetados pelo Vite */
</style>
```

### Ordem de imports

Enforçada pelo `eslint-plugin-import` (regra `import/order`):

| Grupo | Exemplos |
|---|---|
| `builtin` | `node:path`, `node:fs` |
| `external` | `vue`, `vite`, `@solar-icons/vue` |
| `internal` | `@/components/…`, `@/composables/…` |
| `parent` | `../foo` |
| `sibling` | `./foo` |
| `index` | `./` |
| `type` | `import type { … }` |

- Linha em branco obrigatória entre grupos.
- Grupos em ordem alfabética.
- `import type` sempre com a sintaxe inline (`import { type Foo }`) ou no grupo `type`.

---

## Stories como contrato vivo do componente

As stories são a documentação executável do componente — devem sempre refletir o estado atual da API. **Qualquer mudança no componente exige atualização das stories afetadas.**

### Regras de stories

- **`Playground`** — story sem `render`, usa os `args` do `meta`. Sempre o primeiro export.
- **`AllVariants` / `AllStates`** — mostra todas as variantes/estados em uma única view.
- **Contexto de exibição** — componentes com largura intrínseca definida (ex: `MenuItem`) devem usar `decorators` no `meta` para garantir o contexto correto em todas as stories, incluindo o Playground:

```ts
decorators: [
  () => ({ template: '<div style="width: 220px;"><story /></div>' }),
],
```

Isso evita repetir o wrapper em cada story individual.

- **Largura do componente** — se o componente tem `min-width` fixo (ex: MenuItem com 220px), o decorator do `meta` define esse contexto. As stories de multi-itens não precisam repetir `width` no wrapper.
- **Copy neutra** — textos de exemplo em inglês ou PT-B genérico SaaS; sem marcas ou verticais específicas nas stories exportadas como contrato da biblioteca.

### O que atualizar ao mudar um componente

| Mudança no componente | O que atualizar nas stories |
|---|---|
| Nova prop | Adicionar ao `argTypes` + `args` + story que demonstra o uso |
| Prop removida | Remover de `argTypes`, `args` e todas as stories que a usavam |
| Novo estado/variante | Adicionar à story `AllStates` / `AllVariants` |
| Mudança de default | Atualizar `args` do `meta` |
| Mudança visual (layout, espaçamento) | Re-validar com Playwright e ajustar se necessário |

---

## Pixel-perfect com Figma MCP + Playwright

O fluxo obrigatório ao implementar componentes a partir do Figma é:

### 1. Extrair dados do Figma MCP antes de implementar

Sempre chame `get_design_context` (e `get_screenshot` para referência visual) **antes** de escrever qualquer CSS. Os dados retornados são a fonte de verdade para valores exatos — não faça suposições.

```
get_design_context(fileKey, nodeId)   ← layout, cores, bordas, espaçamentos
get_screenshot(fileKey, nodeId)       ← referência visual
```

### 2. Mapear dados do Figma para tokens `--veo-*`

O Figma expõe os valores como tokens semânticos com fallback hex. Sempre use o token `--veo-*` equivalente — **nunca o valor hex**.

| Figma (fill / stroke) | Token CSS |
|---|---|
| `var(--Backgrounds-bg-base, #F8FAFF)` | `var(--veo-bg-base)` |
| `var(--Backgrounds-bg-surface, #FFFFFF)` | `var(--veo-bg-surface)` |
| `var(--Borders-border-default, #E2E8F4)` | `var(--veo-border-default)` |
| `var(--Borders-border-strong, …)` | `var(--veo-border-strong)` |
| `var(--Text-text-primary, #0D1A36)` | `var(--veo-text-primary)` |
| `var(--Text-text-secondary, #2E4878)` | `var(--veo-text-secondary)` |
| `var(--Brand-brand-default, #2F6FED)` | `var(--veo-brand-default)` |
| `var(--Status-success, #16A34A)` | `var(--veo-status-success)` |

**Exemplo real** — Avatar initials no Figma:
```
fill: var(--Backgrounds-bg-base, #F8FAFF)
stroke-width: 2px
stroke: var(--Borders-border-default, #E2E8F4)
```
Implementação correta:
```scss
background-color: var(--veo-bg-base);
border: 2px solid var(--veo-border-default);
```

### 3. Verificar dimensões e sobreposições com os dados do nó

Para valores de layout (posições, margens negativas, tamanhos), extraia diretamente do `get_design_context`. Exemplo para AvatarStack — posições absolutas no Figma revelam o overlap real:

```
// lg (38px): left[0] = 0px, left[1] = 24.29% × 140px = ~34px → overlap = 38-34 = 4px
// md (32px): left[0] = 0px, left[1] = 30px → overlap = 32-30 = 2px
// sm (24px): left[0] = 0px, left[1] = 23px → overlap = 24-23 = 1px
```

### 4. Validar no browser com Playwright

Após implementar, use o **Playwright MCP** para comparar com o screenshot do Figma:

```
# Storybook rodando em localhost:6006
browser_navigate → story do componente
browser_take_screenshot → comparar visualmente com get_screenshot do Figma
```

Ajuste até a renderização no browser bater com o design. Só marque como pronto após essa validação.

---

## Regras de componente

### 1. Composition API com `<script setup lang="ts">`

Sempre. Sem exceções. Nunca Options API.

```vue
<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './Button.types'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
})
</script>
```

---

### 2. SCSS inline no `<style lang="scss">` + BEM com prefixo `veo-`

- Escreva o SCSS **diretamente no bloco `<style lang="scss">`** do `.vue`.
  - O Vite injeta variáveis e mixins automaticamente via `additionalData`. Arquivos `.scss` externos importados com `@use` não recebem essa injeção, então não use `@use 'Component.scss'` dentro do `<style>`.
- Prefixo `veo-` em todos os blocos BEM.
- Modificadores com **hífen simples**: `.-sm`, `.-primary`, `.-loading`.
- Use `&` para elementos (`&__icon`) e `&.-modifier` para modificadores.

```vue
<!-- Button.vue -->
<style lang="scss">
// ✅ Estilos aqui — variáveis e mixins disponíveis sem @use
.veo-button {
.veo-button {
  // Block
  display: inline-flex;
  align-items: center;
  gap: var(--veo-space-2);
  border-radius: var(--veo-radius-md);
  transition: all var(--veo-transition-fast);

  // Elements
  &__icon {
    flex-shrink: 0;
  }

  &__label {
    font-weight: var(--veo-font-weight-medium);
  }

  // Modificadores de tamanho  ← hífen simples
  &.-sm  { padding: var(--veo-space-1) var(--veo-space-3); font-size: var(--veo-font-size-sm); }
  &.-md  { padding: var(--veo-space-2) var(--veo-space-4); font-size: var(--veo-font-size-md); }
  &.-lg  { padding: var(--veo-space-3) var(--veo-space-5); font-size: var(--veo-font-size-lg); }

  // Modificadores de variante
  &.-primary  { background-color: var(--veo-brand-default); color: var(--veo-text-on-brand); }
  &.-ghost    { background-color: transparent; border: 1px solid var(--veo-border-default); }

  // Estados compostos
  &.-sm.-icon-only { padding: var(--veo-space-1); }

  // Estados
  &.-loading  { pointer-events: none; opacity: 0.7; }
  &.-disabled,
  &:disabled  { pointer-events: none; opacity: 0.4; }
}
```

---

### 3. Design Tokens — nunca valores crus

**Nunca** use hex, px ou valores literais. Sempre referencie os tokens CSS.

```scss
// ✅ Correto
color: var(--veo-color-primary);
padding: var(--veo-space-4);
border-radius: var(--veo-radius-md);
font-size: var(--veo-font-size-sm);
transition: color var(--veo-transition-fast);

// ❌ Errado
color: #2563eb;
padding: 16px;
border-radius: 6px;
```

> Os tokens estão em `src/styles/_variables.scss` e são injetados automaticamente
> em todos os componentes via `vite.config.ts` — sem necessidade de `@use` manual.

---

### 4. Tipos colocados com o componente

Cada componente tem seu `Button.types.ts` local. Tipos globais ficam em `src/types/`.

```typescript
// Button.types.ts
import type { Size, Variant } from '@/types'

export type ButtonVariant = Variant | 'ghost' | 'link'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: Size
  label?: string
  leadingIcon?: string
  trailingIcon?: string
  disabled?: boolean
  loading?: boolean
  block?: boolean
  // Se href → renderiza <a>; se to → renderiza <router-link>
  href?: string
  to?: string | object
}
```

---

### 5. classList via computed

Nunca ternários inline no template. Sempre um `computed` para as classes.

```typescript
// ✅ Correto
const classList = computed(() => [
  `veo-button`,
  props.variant && `-${props.variant}`,
  props.size    && `-${props.size}`,
  props.block   && '-block',
  props.loading && '-loading',
  (props.disabled || props.loading) && '-disabled',
].filter(Boolean))
```

```vue
<button :class="classList">...</button>
```

---

### 6. Variantes e tamanhos via constantes + enums

Nunca magic strings espalhadas. Use os enums de `src/constants/`.

```typescript
// src/constants/index.ts
export enum Variant {
  Primary   = 'primary',
  Secondary = 'secondary',
  Success   = 'success',
  Danger    = 'danger',
  Warning   = 'warning',
  Ghost     = 'ghost',
}

export enum Size {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
}
```

```typescript
// Uso nos defaults
import { Variant, Size } from '@/constants'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: Variant.Primary,
  size: Size.Md,
})
```

---

### 7. Componente dinâmico para href/to

Botões e links seguem o padrão de componente dinâmico:

```typescript
const tag = computed(() => {
  if (props.to)   return resolveComponent('RouterLink')
  if (props.href) return 'a'
  return 'button'
})
```

```vue
<component :is="tag" v-bind="attrs" :class="classList">
  <slot>{{ label }}</slot>
</component>
```

---

### 8. Slots com fallback para props

Todo slot deve ter fallback via prop equivalente.

```vue
<!-- ✅ -->
<slot>{{ label }}</slot>

<!-- Named slots -->
<slot name="leading">
  <VeoIcon v-if="leadingIcon" :name="leadingIcon" />
</slot>
```

---

### 9. Composables para lógica complexa

Se um componente precisar de lógica com mais de ~20 linhas, extraia para um composable.

```typescript
// composables/useDisclosure.ts
export function useDisclosure(initial = false) {
  const isOpen = ref(initial)
  const open   = () => { isOpen.value = true }
  const close  = () => { isOpen.value = false }
  const toggle = () => { isOpen.value = !isOpen.value }
  return { isOpen, open, close, toggle }
}
```

---

### 10. Emits tipados

```typescript
// types.ts
export interface ModalEmits {
  (e: 'open'):  void
  (e: 'close'): void
  (e: 'confirm', value: unknown): void
}

// Component.vue
const emit = defineEmits<ModalEmits>()
```

---

### 11. Acessibilidade obrigatória

- Elementos interativos: `@include focus-visible-ring` no SCSS.
- Inputs: sempre `id` + `<label for="">`.
- Ícones decorativos: `aria-hidden="true"`.
- Estado desabilitado: `:disabled` no elemento nativo ou `aria-disabled="true"`.
- Modais/Drawers: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
- Loading states: `aria-busy="true"`.

---

### 12. Export público

```typescript
// Button/index.ts
export { default as VeoButton } from './Button.vue'
export type { ButtonProps, ButtonVariant } from './Button.types'

// src/index.ts — public API do pacote, ordem alfabética
export * from './components/primitives/Button'
export * from './components/primitives/Badge'
// ...
```

---

## Customização por projeto

Os tokens são **defaults** que podem ser sobrescritos por projeto consumidor.

### Opção A — SCSS (compile-time)
Defina as variáveis `!default` antes de importar:
```scss
// theme.scss do projeto consumidor
$veo-brand-default: #F05A28;
$veo-font-body:     'Inter', sans-serif;
$veo-radius-base:   4px; // todos os raios derivam daqui
@use '@veo/ui/styles';
```

### Opção B — CSS Custom Properties (runtime)
Funciona com o CSS pré-compilado:
```css
:root {
  --veo-brand-default: #F05A28;
  --veo-brand-hover:   #D44E20;
  --veo-brand-subtle:  #FFF0EB;
  --veo-font-body:     'Inter', sans-serif;
  --veo-radius-md:     4px;
}
```

### Variáveis `!default` disponíveis
| Variável SCSS | Padrão | Descrição |
|---|---|---|
| `$veo-brand-default` | `#2F6FED` | Cor primária |
| `$veo-brand-hover` | `#2350C8` | Hover da cor primária |
| `$veo-brand-subtle` | `#E8F2FF` | Background sutil brand |
| `$veo-brand-text` | `#1A3A8F` | Texto em contexto brand |
| `$veo-accent-default` | `#0096AA` | Cor de destaque secundária |
| `$veo-font-display` | `'Montserrat'` | Fonte de headings |
| `$veo-font-body` | `'DM Sans'` | Fonte de corpo/UI |
| `$veo-font-mono` | `'JetBrains Mono'` | Fonte mono/dados |
| `$veo-radius-base` | `8px` | Raio base (outros derivam via calc) |

> Use `src/styles/_theme.scss` como template de override.

---

## Tokens de referência rápida

> Prefixo: `--veo-` em todos os tokens.

### Cores semânticas
| Token | Light | Dark |
|---|---|---|
| `--veo-brand-default` | `#2F6FED` | `#2F6FED` |
| `--veo-text-primary` | `#0D1A36` | `#EEF2FF` |
| `--veo-text-secondary` | `#2E4878` | `#B0BCDA` |
| `--veo-text-muted` | `#5A6A8A` | `#7888AA` |
| `--veo-bg-base` | `#F8FAFF` | `#050810` |
| `--veo-bg-surface` | `#FFFFFF` | `#0A0F1C` |
| `--veo-border-default` | `#E2E8F4` | `rgba(#fff, 7%)` |
| `--veo-status-success` | `#16A34A` | `#34D399` |
| `--veo-status-error` | `#DC2626` | `#F87171` |
| `--veo-status-warning` | `#D97706` | `#FBBF24` |
| `--veo-status-info` | `#1A3A8F` | `#4D8EFF` |

### Tipografia
`--veo-font-display` / `--veo-font-body` / `--veo-font-mono`
`--veo-font-size-xxxs` (9px) → `--veo-font-size-6xl` (64px)
`--veo-font-weight-light/regular/medium/semibold/bold/extrabold/black`
`--veo-line-height-xxs` → `--veo-line-height-3xl`

### Radius (derivado de `$veo-radius-base: 8px`)
`xxs(2)` `xs(4)` `sm(6)` `md(8)` `lg(12)` `xl(16)` `xxl(18)` `full(9999)`

### Sombra / Transição
`--veo-shadow-sm/md/lg/xl` · `--veo-transition-fast(150ms)/normal(250ms)/slow(400ms)`

---

## Mixins disponíveis

```scss
@include focus-visible-ring;         // :focus-visible outline acessível
@include truncate;                   // text-overflow: ellipsis
@include sr-only;                    // visualmente oculto, acessível
@include flex-center;                // flex + center
@include flex-between;               // flex + space-between
@include elevation('md');            // box-shadow por nível: sm|md|lg|xl
@include breakpoint('md') { }        // min-width media query
@include custom-scrollbar;           // scrollbar customizada
```

---

## Ícones — @solar-icons/vue

Biblioteca padrão para todos os ícones do design system.
Repositório: https://github.com/saoudi-h/solar-icons

### VeoIcon — componente interno (use sempre este dentro do design system)

**Dentro de qualquer componente do projeto, use sempre `VeoIcon` de `@/components/primitives/Icon`.**
Nunca importe diretamente de `@solar-icons/vue` em componentes internos — `VeoIcon` encapsula a biblioteca,
garante consistência visual (variantes, tamanhos, herança de cor via `currentColor`) e facilita futuras trocas de biblioteca.

```vue
<script setup lang="ts">
import { VeoIcon } from '@/components/primitives/Icon'
</script>

<template>
  <!-- Decorativo: aria-hidden no elemento pai ou no próprio VeoIcon -->
  <VeoIcon icon="Home" :size="20" aria-hidden="true" />

  <!-- Com variante de cor -->
  <VeoIcon icon="Settings" :size="16" variant="muted" />

  <!-- Peso diferente -->
  <VeoIcon icon="AddCircle" :size="24" weight="Bold" />
</template>
```

### Props do VeoIcon

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `icon` | `string` | — | Nome do ícone Solar (ex: `'Eye'`, `'Home'`) |
| `size` | `number` | `20` | Tamanho em px — sempre número, sem unidade |
| `weight` | `IconWeight` | `'Bold'` | Estilo visual do ícone |
| `variant` | `IconVariant` | `'default'` | Variante de cor semântica |

### Variantes de cor (`IconVariant`)

| Variante | Token aplicado |
|---|---|
| `default` | `--veo-text-primary` |
| `muted` | `--veo-text-secondary` |
| `blue` | `--veo-brand-default` |
| `green` | `--veo-status-success` |
| `amber` | `--veo-status-warning` |
| `red` | `--veo-status-error` |
| `purple` | `--veo-color-purple-600` |

> **Prefira herdar a cor pelo CSS pai** (via `currentColor`) em vez de definir `variant` — isso permite que estados como `:hover`, `.-error`, `.-disabled` controlem a cor do ícone sem props adicionais.

### Importação direta de @solar-icons/vue — quando é permitida

Importe diretamente de `@solar-icons/vue` **apenas** em contextos fora do design system: páginas, layouts de app, ou projetos consumidores que ainda não possuem `VeoIcon` disponível.

```vue
<!-- ✅ Dentro do design system — use VeoIcon -->
import { VeoIcon } from '@/components/primitives/Icon'

<!-- ✅ Em páginas/apps fora do design system — import direto é ok -->
import { Home, Settings } from '@solar-icons/vue'

<!-- ❌ Nunca faça dentro de componentes primitivos/ui/layout do @veo/ui -->
import { Eye } from '@solar-icons/vue'
```

### Estilos disponíveis (`IconWeight`)

```typescript
import { IconWeight } from '@/constants'

// Linear      → traço fino (padrão)
// Bold        → preenchido sólido
// BoldDuotone → dois tons com transparência
// Broken      → traço com corte
// Outline     → outline mais espesso
// TwoTone     → dois tons acento + base
```

### Regras

1. **Sempre use `VeoIcon`** dentro de componentes do design system — nunca importe diretamente de `@solar-icons/vue`.
2. **Sempre `aria-hidden="true"`** em ícones decorativos.
3. **Nunca defina `color` inline** — use `color: var(--veo-...)` no CSS pai e deixe o ícone herdar via `currentColor`.
4. **`size` em número** — use o valor em px sem unidade: `:size="16"`, não `size="16px"`.
5. **Peso padrão é `Linear`** — use `Bold` ou `BoldDuotone` apenas quando o design especificar.
6. Para ícones que precisam de label acessível, envolva em `<span>` com `role="img"` e `aria-label`.

### Provider global (opcional)

Configure defaults uma vez no `main.ts` do projeto consumidor:

```typescript
import { SolarIconsProvider } from '@solar-icons/vue'

app.use(SolarIconsProvider, {
  weight: 'Linear',
  size: 20,
  color: 'currentColor',
})
```

---

## Checklist ao criar um componente

**Antes de implementar**
- [ ] `get_design_context` + `get_screenshot` no Figma MCP para o nó do componente
- [ ] Mapear tokens Figma (`--Backgrounds-*`, `--Borders-*`, `--Text-*`) para `--veo-*`
- [ ] Extrair dimensões, espaçamentos e posições dos dados do nó — não adivinhar

**Implementação**
- [ ] Pasta `PascalCase` com `Component.vue`, `Component.types.ts`, `Component.stories.ts`, `index.ts`
- [ ] `<script setup lang="ts">` com props tipadas via interface
- [ ] Defaults via `withDefaults` usando enums de `@/constants`
- [ ] `classList` via `computed` — sem ternários inline no template
- [ ] SCSS inline em `<style lang="scss">` com BEM + prefixo `veo-`
- [ ] Tokens `--veo-*` em todos os valores de estilo — nunca hex/px literal
- [ ] Slots com fallback para props equivalentes
- [ ] Acessibilidade: focus-visible, aria, disabled
- [ ] Export em `Component/index.ts` e `src/index.ts`

**Validação**
- [ ] Screenshot no Storybook via Playwright MCP
- [ ] Comparar visualmente com o `get_screenshot` do Figma
- [ ] Ajustar até pixel-perfect antes de marcar como pronto

---

## Publicação no npm

### Workflow obrigatório

**NUNCA use `npm login` interativo.** Sempre use o token NPM armazenado no `.env`.

### 1. Configurar autenticação (uma vez por sessão)

```bash
source .env
echo "//registry.npmjs.org/:_authToken=${NPM_TOKEN}" > .npmrc
npm whoami  # Verificar autenticação
```

O token fica em `.env` (nunca commitar):
```
NPM_TOKEN=npm_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> **Como obter o token**: npmjs.com → Account → Access Tokens → Generate New Token → tipo **"Publish"** ou **"Automation"**

### 2. Criar changeset para mudanças

```bash
# Criar arquivo de changeset manualmente
cat > .changeset/nome-da-mudanca.md << 'EOF'
---
"@gabrielwasz/veo-ui": patch
---

Descrição concisa das mudanças (fix, feat, chore...)
EOF
```

Tipos de bump:
- `patch` — bugfixes, correções menores (`0.5.0-beta.5` → `0.5.0-beta.6`)
- `minor` — novas features, componentes (`0.5.0` → `0.6.0`)
- `major` — breaking changes (`0.5.0` → `1.0.0`)

### 3. Fazer version bump

```bash
npx changeset version  # Atualiza package.json, CHANGELOG.md e .changeset/pre.json
```

### 4. Commit e push

```bash
git add .changeset/pre.json CHANGELOG.md package.json
git commit -m "chore: version packages — 0.5.0-beta.X"
git push origin master
```

### 5. Publicar no npm

```bash
npm publish --access public --tag beta
```

> Use `--tag beta` para versões beta/alpha. Para versões estáveis, use `--tag latest` (ou omita, pois é o padrão).

### 6. Verificar publicação

```bash
npm view @gabrielwasz/veo-ui versions --json  # Listar todas as versões
npm info @gabrielwasz/veo-ui dist-tags         # Ver tags (latest, beta, etc)
```

### Fluxo completo (copiar e colar)

```bash
# 1. Autenticar
source .env && echo "//registry.npmjs.org/:_authToken=${NPM_TOKEN}" > .npmrc

# 2. Criar changeset
cat > .changeset/fix-nome.md << 'EOF'
---
"@gabrielwasz/veo-ui": patch
---

fix: descrição do fix
EOF

# 3. Version bump
npx changeset version

# 4. Commit e push
git add .changeset/pre.json CHANGELOG.md package.json
git commit -m "chore: version packages — $(node -p "require('./package.json').version")"
git push

# 5. Publicar
npm publish --access public --tag beta

# 6. Limpar changeset temporário (se houver)
rm .changeset/fix-nome.md 2>/dev/null || true
```

### Troubleshooting

| Erro | Solução |
|---|---|
| `E403 You cannot publish over the previously published versions` | A versão já existe no npm. Rode `npx changeset version` novamente para fazer novo bump. |
| `E401 Unauthorized` | Token inválido ou expirado. Gere um novo token no npmjs.com e atualize o `.env`. |
| `.npmrc` commitado por engano | Adicione `.npmrc` ao `.gitignore` e remova do git: `git rm --cached .npmrc`. |

### Segurança

- `.env` está no `.gitignore` — **nunca commitar tokens**
- `.npmrc` é gerado localmente e não deve ser commitado
- Token com escopo `Publish` ou `Automation` apenas
- Revogue tokens antigos em npmjs.com/settings/tokens se não forem mais usados
