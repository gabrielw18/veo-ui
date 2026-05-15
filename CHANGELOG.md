# Changelog

## 0.3.6 — VeoDrawer/VeoModal: Teleport `defer` + `inheritAttrs: false`

### Fixed

- `VeoDrawer` `__panel`: `overflow: clip` após `overflow: hidden` (fallback). O painel não deve ser scrollport; `scrollIntoView` em conteúdo do `__body` podia definir `scrollTop` no painel e deslocar o header. `clip` impede esse scroll acidental em browsers que suportam.

- `VeoDrawer` e `VeoModal`: `<Teleport to="body">` agora usa `defer: true` (Vue 3.5+). Em alguns cenários — sobretudo viewport mobile com dois `<VeoDrawer>` montados em simultâneo no mesmo template (ex.: drawer de navegação `v-else` + drawer de feature aberto pelo `RouterView`) — o `<Teleport>` mostrava o `.veo-drawer` *inline* no parent original em vez de mover para `body`. Resultado visível: o painel aparecia sem backdrop, “dentro” da página, sobre o conteúdo. Com `defer`, o teleport resolve o target depois do tick de mount, evitando o race condition.
- `VeoDrawer` e `VeoModal`: `defineOptions({ inheritAttrs: false })` + `v-bind="$attrs"` na raiz `.veo-drawer` / `.veo-modal`. Elimina o warning Vue *“Extraneous non-props attributes (class) … renders fragment or teleport root nodes”* e faz com que `class`, `id`, `data-*` etc. passados ao componente apliquem-se ao nó real (necessário para seletores `:deep(.spy-x .veo-drawer__panel)` em apps consumidoras).

## 0.3.5 — VeoDrawer/VeoModal: focus sem scroll + scroll lock partilhado

### Fixed

- `useFocusTrap`: `focus()` (auto-foco inicial, trap por Tab/Shift+Tab e restore do foco anterior) agora usa `{ preventScroll: true }`. Sem isso, ao abrir um drawer/modal o browser scrollava o ancestral rolável mais próximo (ex.: `<main scrollable>` da aplicação), provocando “conteúdo vazio / a subir” e header recortado. **Esta era a causa-raiz do bug do drawer de planos.**
- Novo `composables/useScrollLock` partilhado por `VeoDrawer` e `VeoModal`: contador para múltiplos consumidores aninhados, restauro exato de `overflow` em `<html>` e `<body>`, e compensação de `padding-right` para evitar layout shift quando a barra de rolagem desaparece.
- `VeoModal`: deixou de pisar diretamente em `document.body.style.overflow`; usa o novo lock partilhado e limpa estado em `onBeforeUnmount`.
- `VeoDrawer`: adicionado `isolation: isolate` à raiz para garantir stacking context independente.

## 0.3.4 — VeoDrawer scroll + lock do documento (substituído por 0.3.5)

### Fixed

- `VeoDrawer`: `overflow: hidden` de volta em `__panel` (scroll único em `__body` com `min-height: 0` + `overscroll-behavior: contain`).

## 0.3.3 — VeoDrawer overflow no painel

### Fixed

- `VeoDrawer`: removido `overflow: hidden` de `__panel` — o recorte da animação e do overlay fica na raíz `.veo-drawer` (`overflow: hidden` + `inset: 0`); o scroll vertical continua apenas em `__body` (`overflow-y: auto` + `min-height: 0`). Evita formulários “vazios” / conteúdo recortado em painéis altos (ex.: gestão de planos).

## 0.3.2 — Drawer scroll em flex

### Fixed

- `VeoDrawer`: corpo rolável (`__body`) com `min-height: 0` e `min-width: 0` para o item flex encolher corretamente dentro do painel com `overflow: hidden`; painel com `min-height: 0` na cadeia flex. Corrige conteúdo “sumido” ou recortado em formulários longos (ex.: gestão de planos).
- `VeoModal`: `__dialog` com `min-height: 0` e `overflow: hidden`; `__body` com `min-height: 0` e `min-width: 0` para o mesmo padrão de scroll em colunas flex.

## 0.3.1 — Layout shell e formulários

### Fixed

- `VeoSidebar`: área de navegação com `min-width: 0` e `overflow-x: hidden` para evitar barra de rolagem horizontal.
- `VeoMenuItem` / `VeoMenuSection`: removido `min-width: 220px` que forçava overflow; label do item com truncamento (`min-width: 0` + `truncate`).
- `VeoKpiCard`: `overflow: hidden` no container para o acento superior respeitar o `border-radius`.
- `VeoSelect`: espaçamento label/campo via token `var(--veo-space-1)` em vez de valor fixo.
- `VeoCard`: cabeçalho exibido quando há apenas `caption` (sem repetir título vazio).
- `VeoPopover`: posicionamentos `bottom-start` e `bottom-end` para painéis alinhados à borda do trigger (evita overflow horizontal no canto da viewport).
- Stories `Layout/Popover`: `AllPlacements` e argTypes cobrem `bottom-start` / `bottom-end`.

## 0.3.0 — Charts (Chart.js)

### Added

- `VeoBarChart`, `VeoLineChart`, `VeoAreaChart` em `src/components/data/Chart/` — dados via props `labels` / `datasets` / `options`, cores resolvidas em runtime a partir de `--veo-chart-color-*`, `--veo-chart-grid` e `--veo-chart-text`; atualização ao mudar `data-theme` no `<html>`.
- Stories `Data/Chart` (Bar / Line / Area).
- Peer opcionais `chart.js` e `vue-chartjs` (`peerDependenciesMeta.optional`); o bundle da lib **não** inclui Chart.js (externos no Vite).

### Notas para consumidores

- Para usar gráficos: `pnpm add chart.js vue-chartjs` no app (versões compatíveis com as peers declaradas).

## 0.2.1 — Tokens de superfície, Card/KpiCard/IconBox/Badge

### Added

- SCSS: tokens `--veo-radius-2xl`, `--veo-radius-3xl` (`$veo-radius-2xl` / `$veo-radius-3xl` com `!default`).
- Tokens semânticos `--veo-card-accent-*`, `--veo-iconbox-grad-*`, `--veo-chart-*` e `--veo-color-border-focus` (referencia `var(--veo-brand-default)` no `:root`).
- Mixins `accent-line`, `hover-glow`, `gradient-text`, `glass-surface` em `_mixins.scss`.
- `VeoCard`: props opcionais `accent`, `variant` (`elevated` \| `glass` \| `outlined`), `glowOnHover`; loader com fundo derivado de `--veo-bg-surface`.
- `VeoKpiCard`: `accent`, `glowOnHover`, `monoValue`, `iconGradient`; raio padrão `var(--veo-radius-2xl)`.
- `VeoBadge`: variante `blue` (tom info).
- `VeoIconBox`: prop `gradient` (`primary` \| `secondary` \| `tertiary` \| `quaternary`).

## 0.2.0 — Design system vertical-agnóstico

### Breaking changes

- `src/components/product/` foi renomeado para `src/components/patterns/`.
- `VehicleCard` → `VeoListingCard` — nova API: `title`, `detailLines`, `price` como string opcional, `status` genérico (`active` \| `pending` \| `draft` \| `archived`), slots `#media`, `#meta`, `#badge`, `#footer`, `#actions`.
- `LeadCard` → `VeoInquiryCard` — prop `vehicle` removida; use `subtitle`. Canais fixos removidos; use `source` / `sourceLabel` / `sourceIcon` ou slot `#source`.
- `PortalCard` → `VeoIntegrationCard` — `slug` livre (`string`); `primaryStat` `{ value, label }` em vez de `activeListings`; textos de ação via `syncLabel` / `configureLabel`.
- `PortalStatusRow` → `VeoIntegrationStatusRow` — mesma linha de generalização; `primaryStat` opcional; eventos `sync` / `configure` passam `slug` opcional.
- `LeadTimeline` → `VeoActivityTimeline` — tipos `ActivityTimelineEvent`, `ActivityEventType`; autor opcional com prefixo configurável `authorPrefix`.
- `VeoVehicleForm` **removido** da API pública — substituído pela story `Recipes/SectionedForm` (composição com primitivos).

### Migração rápida

- Campos como ano, quilometragem, portais ou nomes de marketplaces devem ser expressos pelo app via `detailLines`, slots ou dados próprios.
- Importações: `@veo/ui` exporta `VeoListingCard`, `VeoInquiryCard`, `VeoIntegrationCard`, `VeoIntegrationStatusRow`, `VeoActivityTimeline`, `VeoThemeCard`.
