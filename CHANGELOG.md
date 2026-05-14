# Changelog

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
