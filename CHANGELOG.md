# Changelog

## 0.6.0-beta.21

### Minor Changes

- fix(icons): atualiza `@solar-icons/vue` para 2.x — corrige `Error: <svg> attribute transform: Expected transform function, "none".` em TODO ícone da aplicação

  Causa raiz (confirmada lendo o `IconBase` da 1.x): o `SolarIcon` interno sempre escrevia
  o atributo `transform` no `<svg>` raiz — `scale(-1, 1)` quando espelhado, senão a
  **string literal `"none"`**. `"none"` é válido como valor da propriedade CSS
  `transform`, mas **inválido** como valor do atributo SVG `transform` (que exige uma
  transform-function-list) — daí o warning do navegador em todo ícone renderizado, já que
  o `Icon.vue`/`IconBox.vue`/`MenuItem.vue` do veo-ui nunca expunham prop de espelhamento
  para evitar o caminho. O `IconBase` da 2.0.1 não tem mais prop de mirror nem escreve
  `transform` — confirmado lendo o novo `dist/lib/IconBase.mjs` e renderizando os ícones
  via `@vue/server-renderer` (nenhum `<svg>` gerado tem atributo `transform`).

  **Breaking, por isso minor (convenção deste repo em 0.x — ver `.changeset/README.md`):**

  - `@solar-icons/vue` sobe de `^1.2.0` para `^2.0.1` em `peerDependencies` **e**
    `devDependencies` — quem instala do zero precisa da 2.x.
  - A 2.x reorganizou os exports: o barril raiz não expõe mais os ícones individualmente:
    agora vêm do subpath `/dynamic` (nome + sufixo `Icon`, com prop `weight` para trocar
    de estilo em runtime — o enum de `weight` não mudou) ou de um subpath de estilo fixo
    (`/linear`, `/bold`, etc., sem prop `weight`). `Icon.vue` e `IconBox.vue` (lookup
    dinâmico pelo nome passado via prop `icon`) migraram para `@solar-icons/vue/dynamic`;
    `MenuItem.vue` (seta fixa, sempre no estilo Linear — era o default global do pacote na
    1.x, nunca sobrescrito) e `ConnectionChip.vue` (ícone de aviso fixo em Linear) migraram
    para imports estáticos do subpath `/linear`, mais tree-shakeable.
  - **Dois nomes de ícone da 1.x não existem mais na 2.x — quebra silenciosa** (o `icon` é
    uma prop `string` solta, sem union de tipos, então o TypeScript não pega):
    - `Magnifer` (grafia errada, mantida na 1.x) → **`Magnifier`** (grafia corrigida)
    - `Plain` (idem) → **`Plane`** (ícone de avião — usado como ícone de "enviado")
    - Os outros 12 nomes usados hoje pelo app consumidor (`AltArrowDown`, `CheckCircle`,
      `ClockCircle`, `CloseCircle`, `DangerCircle`, `Ghost`, `HamburgerMenu`,
      `LockKeyholeMinimalistic`, `MenuDots`, `PauseCircle`, `Shop`, `UserCircle`) e os
      demais usados internamente pelo app (`Sun`, `Moon`, `Bill`, `Box`, `ChartSquare`,
      `Delivery`, `Document`, `History`, `LinkRound`, `PlugCircle`, `Refresh`, `Ruler`,
      `Settings`, `UsersGroupRounded`, `Widget`) continuam existindo com o mesmo nome na
      2.x — só ganharam o sufixo `Icon` internamente, que é detalhe de implementação do
      veo-ui, não do consumidor.

  **Fix de build encontrado durante a migração (não é da dependência, é nosso):**
  `vite.config.ts` externalizava `@solar-icons/vue` por **string exata**, que só casava o
  import antigo do barril raiz. Os novos imports por subpath (`@solar-icons/vue/dynamic`,
  `@solar-icons/vue/linear`) não batem numa string exata e voltaram a ser bundlados
  inteiros no dist — ~2500 ícones, dist 2.6M → 73M. Corrigido trocando a entrada por regex
  (`/^@solar-icons\/vue(\/|$)/`), mesmo padrão já usado para `maska`/`date-fns`
  (`tree-shakeable-dist.md`, `fix-datefns-external.md`).

  Ação para o consumidor (`erp-shop-integrator`, fora deste changeset): trocar
  `icon="Magnifer"` → `icon="Magnifier"` e `icon="Plain"` → `icon="Plane"` ao atualizar
  para esta versão.

## 0.6.0-beta.20

### Patch Changes

- RadioGroup: o círculo do radio virava oval no app consumidor. O
  `.veo-radio-group__dot` é flex item dentro de `__control` (18px) e não declarava
  `flex-shrink: 0` nem `box-sizing: border-box` — sem o reset de `globals.scss` a
  borda de 1.5px levava a caixa a 21px, o flex esmagava só a largura e a altura
  sobrava (18×20). Agora o dot e o miolo `::after` travam com
  `box-sizing: border-box`, `flex: 0 0` e `aspect-ratio: 1`: redondo com ou sem
  reset no consumidor.

## 0.6.0-beta.19

### Minor Changes

- VeoPage: shell de página (largura com teto ajustável por `--veo-page-max-width`,
  calha responsiva 24px→16px em ≤1023px, ritmo vertical de 24px entre seções e
  header opcional por props). Substitui wrappers CSS ad-hoc no consumidor — nome
  de wrapper errado passava em silêncio; agora quebra no `vue-tsc`.

  PageHeader: `.veo-page-header` não tem mais `margin-bottom`. Como ele é sempre
  filho de um container com `gap`, a margem SOMAVA ao gap (48px abaixo do título
  contra 24px entre as demais seções). Quem usa o PageHeader solto dentro de um
  container sem `gap` precisa passar a espaçar pelo container.

  IconButton: `cursor: pointer` na base. `<button>` não é pointer por padrão no
  navegador e o componente não declarava nenhum, então todo ícone-botão ficava
  sem o afeto de clique — visível ao lado de um `VeoButton`, que já declarava.

  Card: prop `clickable` de verdade — cursor pointer, `role="button"`, foco por
  Tab e ativação por Enter/Espaço no mesmo `@click` de quem usa. Antes o
  `clickable` não existia na API: quem passava a prop recebia um atributo HTML
  inerte.

## 0.6.0-beta.18

### Patch Changes

- 1e3df5d: fix(Button): `box-sizing: border-box` na base do `.veo-button`. Sem isto um botão renderizado como `<a>` (variante `href`) com `-block` herda `content-box` e soma padding + borda por cima de `width:100%`, estourando o container em ~42px — anchors não recebem o `border-box` que o UA dá aos `<button>`. O overflow horizontal dentro de um corpo scrollável (ex.: VeoModal) ainda gerava uma scrollbar espúria.

## 0.6.0-beta.17

### Patch Changes

- 8056404: fix(FileUpload): textos da dropzone vêm do locale (default undefined + t()); :deep() morto vira seletor descendente (os <style> do repo não são scoped) — corrige de quebra o SearchInput que mirava a classe inexistente .veo-input\_\_control; guard de i18n deixa de ser denylist e vira heurística sobre a AST do template (@vue/compiler-sfc) com baseline de catraca de mão única (dívida conhecida não bloqueia, string nova bloqueia, baseline só encolhe).

## 0.6.0-beta.16

### Patch Changes

- fix(RichText): ícones da barra de ferramentas trocados por SVG inline (Font Awesome Free) — o pacote de ícones anterior não tinha glifos legíveis de editor (tabela virava gráfico de barras, citação virava balão de chat, lista numerada virava "playlist"). Sem dependência nova: só o path data embutido. Headings seguem como badge H2/H3/H4.

## 0.6.0-beta.15

### Minor Changes

- be4f947: **`VeoRichText`** — editor WYSIWYG genérico cujo `tools[]` monta o **schema** do
  ProseMirror, não só a barra: uma ferramenta ausente não pode ser produzida nem
  digitando, nem colando. Rótulos vêm do bundle de locale (`richText.*`).

  Não é um sanitizador de segurança — é conveniência de edição. Quem persiste o
  HTML continua responsável por sanitizar no servidor.

  **Peers opcionais a instalar** (nenhum deles vem junto com outro):

  ```bash
  npm install @tiptap/vue-3 @tiptap/starter-kit @tiptap/extensions @tiptap/html
  # + @tiptap/extension-table   se usar a ferramenta `table`
  # + @tiptap/extension-image   se usar a ferramenta `image`
  ```

  `@tiptap/html` é exigido mesmo sem `table`/`image`: é ele que compara o HTML com
  o schema.

  Notas de comportamento:

  - Ao ir do modo código para o modo visual, o componente emite
    `conversionWarning` com as tags perdidas **e** emite `update:modelValue` com o
    HTML já conformado ao schema. Na montagem o valor NÃO é reescrito — entrar no
    modo visual é escolha avisada do usuário; montar não é.
  - Mudar `tools` depois de montado recria o editor com o schema novo e reprocessa
    o conteúdo atual por ele: o que não couber no schema novo **sai** (com perda,
    sem aviso — o aviso é só do modo código→visual). Religar uma ferramenta
    removida não traz de volta o que já foi achatado; no modo código o buffer não
    é tocado até o usuário ir ao visual.
  - `link` e `image` existem no schema mas não têm botão nesta versão: sobrevivem a
    colagem e à ida e volta pelo modo código, não há como criá-los pela UI.

## 0.6.0-beta.14

### Minor Changes

- 7eaee2e: feat(locale): sistema de i18n leve (zero-dep). `VeoMessages`/`ptBR`/`useVeoLocale`/`VeoUI` plugin; strings de status, aria e placeholders passam por `t()` com default pt-BR (fallback embutido). Textos default de status mudam de inglês para pt-BR.

## 0.6.0-beta.13

### Minor Changes

- fae6fbf: feat: `toggleDisabled` no IntegrationStatusRow; linhas de Table acessíveis por teclado (`interactiveRows`: tabindex + Enter/Espaço + focus ring); prop `loading` no Drawer (paridade com Modal). Tudo opt-in/retrocompatível.

## 0.6.0-beta.12

### Minor Changes

- 7a1a993: feat(IntegrationStatusRow): prop `hideSync` — esconde o botão de sync em linhas cuja única ação é configurar (ex.: módulos). Opcional; default mantém o botão.

## 0.6.0-beta.11

### Minor Changes

- 7034371: feat(IntegrationStatusRow): prop `statusLabel` para i18n do badge de status

  Sobrescreve o texto do badge (ex.: "Ativo"/"Indisponível"); a variante/cor continua vindo de `status`. Opcional — sem ela, o label default (inglês) é inalterado.

## 0.6.0-beta.10

### Patch Changes

- 5ba0f58: fix(IntegrationStatusRow): empilha verticalmente em telas estreitas (≤560px)

  Adiciona `@media (max-width: 560px)` que troca o layout de linha para coluna (identidade → meta → ações). Sem o breakpoint, as colunas `__meta`/`__actions` (`flex-shrink: 0`) espremiam a identidade a ~0px e o nome/descrição quebravam uma palavra por linha em mobile. Só CSS; sem mudança de API.

## 0.6.0-beta.9

### Minor Changes

- d637e17: feat(IntegrationStatusRow): toggle de ativo, chips slot e descrição (retrocompat)

  Props opcionais `showToggle`/`enabled`/`toggleLabel`/`description` + emit `toggle` + slot `#chips` — para a linha densa de módulos do painel. Todas opcionais; usos existentes inalterados.

## 0.6.0-beta.8

### Patch Changes

- fix(Select): altura das opções do drop alinhada ao trigger (`md` 44px / `sm` 32px); size na listbox teleporta

## 0.6.0-beta.7

### Patch Changes

- bedca2c: fix(build): externaliza `date-fns` e o subpath `maska/vue` — corrige ERR_MODULE_NOT_FOUND em SSR/serverless

  Imports de SUBPATH de deps externalizadas (`date-fns/locale` no DatePicker, `maska/vue`
  no Input) não eram cobertos pelas entradas de external com string exata (`'maska'` só casa
  o bare specifier), então o `preserveModules` bundlava em `dist/node_modules/...` com um
  caminho que o loader ESM do Node NÃO resolve em produção (Nuxt/Nitro serverless) → 500 em
  toda rota que carrega o barril. Agora os externals usam regex (`/^maska(\/|$)/`,
  `/^date-fns(\/|$)/`) e `date-fns` foi declarado em `dependencies`, então os imports viram
  bare e resolvem do node_modules do consumidor.

- fix(Popover): teleporta o painel para `body` com `position: fixed` (padrão), evita clip por `overflow` em tabelas/containers e faz flip vertical perto da borda da viewport

- fix(Select): troca `<select>` nativo por listbox custom (tema veo-ui, opções mais altas, seta no trigger, teleport da lista). Corrige arrow deslocada quando `style`/`class` iam só para o campo nativo (`inheritAttrs: false`). Prop `size` (`sm`/`md`).

## 0.6.0-beta.6

### Minor Changes

- feat(patterns): VeoTableSection — wrapper que padroniza o ritmo vertical de uma seção de tabela

  Novo componente aditivo que envolve a `VeoTable` e é dono do espaçamento vertical de ponta
  a ponta: header (título/eyebrow/subtítulo + `#actions`) → toolbar de filtros (reusa o
  `VeoTableToolbar` por dentro, com `#filters`/`#filter-actions`/`#bulk-actions` e
  `selectedCount`) → corpo (a tabela) → `#footer` (paginação/contadores). Usa um único `gap`
  de flex-column (`sm`/`md`/`lg` → tokens `--veo-space-3/4/6`), então regiões ausentes
  colapsam sozinhas e o consumidor não precisa gerenciar margens ad-hoc.

  Resolve a "alucinação de layout" no topo de telas com tabela: o DS passa a **entregar** o
  padrão de espaçamento em vez de depender de CSS local por página. Nada existente muda —
  `VeoTable`, `VeoTableToolbar` e `VeoPageHeader` seguem intactos.

## 0.6.0-beta.2

### Patch Changes

- 383fb48: fix(build): dist tree-shakeable (preserveModules) — importar 1 componente não puxa mais o bundle inteiro

  O vite passa a emitir **um arquivo por módulo** (espelhando `src/`) e o `sideEffects`
  marca só CSS, então o barril fica tree-shakeable: importar `VeoStack` pesa ~1KB e
  **não arrasta** chart.js/embla/solar-icons — cada dep pesada vive só no chunk do
  componente que a usa. Externaliza `@vuepic/vue-datepicker` e `maska` (deps já
  instaladas no consumidor); dist 4.6M → 2.4M, CSS do datepicker preservado.

  Sem mudança de API nem de CSS — `exports["."]` e `styles.css` idênticos. Aposenta o
  D11: consumidores SSR/Lighthouse-sensíveis (ex.: apps/sites) podem usar os
  componentes reais sem estourar o bundle.

## 0.6.0-beta.1

### Minor Changes

- 22f63c5: feat(layout): VeoStack, VeoCluster e VeoGrid + tier de gap `2xs`

  Primitivas de composição de layout (flex/grid) com gap por token e prop `as`
  para preservar a tag semântica (ul/dl/nav). `VeoCluster` cobre `justify`/`wrap`/
  `baseline` — o que o `VeoRow` (grid 12-col) não faz; `VeoGrid` faz colunas fixas
  (`cols`) ou auto-ajustáveis (`min` + `fit` para auto-fit vs auto-fill).

  Adiciona o tier de gap `2xs` (= `--veo-space-1`) na escala compartilhada, também
  disponível no `VeoRow`. Mudança aditiva — nada existente quebra.

- 66a2c53: feat: VeoTabs, VeoBreadcrumb, VeoPageHeader, VeoSearchInput, VeoIconButton; KpiCard sparkline; MenuItem pulseDot; Sidebar/Topbar 240/56px

## 0.6.0-beta.0

### Minor Changes

- feat: `VeoTabs`, `VeoBreadcrumb`, `VeoPageHeader`, `VeoSearchInput`, `VeoIconButton`
- feat(KpiCard): prop `sparklinePoints` e slot `#chart`
- feat(MenuItem): prop `pulseDot` (`green` | `amber` | `red`)
- feat(SubmenuItem): prop `bullet` (default `true`)
- fix(Sidebar): largura 240px; logo area 56px alinhada ao topbar
- fix(Topbar): altura 56px (3.5rem)
- fix(IconButton): prop `accessibilityLabel` (compatível com `vue/attribute-hyphenation`)
- chore(tokens): default `--veo-font-display` → Montserrat

## 0.5.0-beta.5

### Patch Changes

- fix(Pagination): prevenir NaN quando total/perPage são inválidos

  feat(Banner): adiciona componente de banner com carrossel

## 0.5.0-beta.4

### Patch Changes

- docs: README com links de feedback, campo bugs no npm e templates de issue no GitHub

## 0.5.0-beta.3

### Minor Changes

- Novos componentes e composables: `VeoCarousel`, `VeoCarouselSlide`, `VeoMediaGallery`, `VeoColorPicker`, `VeoFileUpload`, `VeoTableToolbar`, `useCarousel` (Embla, peers opcionais) e `useTableState`. Melhorias em `VeoTable`, `VeoDatePicker` e `VeoInput`. README para consumidores npm, recipes Storybook (HeroSlider, ProductCarousel, DataTableWithFilters, ThemeEditor) e suporte a `breakpoints` no carrossel.

## 0.5.0-beta.2

### Patch Changes

- b103c50: fix(KpiCard): layout uniforme no grid da story AllVariants e width 100% no componente

## Política de versionamento

Este pacote segue **[SemVer](https://semver.org/)** enquanto a API estabiliza.

| Segmento        | Significado                                                        |
| --------------- | ------------------------------------------------------------------ |
| `0.MINOR.PATCH` | Desenvolvimento pré-1.0 — breaking changes permitidos no **minor** |
| `-beta.N`       | Pré-release publicada com `npm publish --tag beta`                 |
| `1.0.0`         | Primeira versão **estável** (futuro), publicada na tag `latest`    |

**Instalação (beta — único canal até `1.0.0`):** `npm install @gabrielwasz/veo-ui@beta`

> Não existe tag `latest` estável ainda. Evite `npm install @gabrielwasz/veo-ui` sem `@beta` até o release `1.0.0`.

### Quando subir a versão

| Tipo de mudança                       | Bump                                               | Exemplo                                    |
| ------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| Vários fixes / micro-tasks acumulados | **patch** (ou `-beta.N` se já publicou essa patch) | `0.5.0-beta.1` → `0.5.1` ou `0.5.0-beta.2` |
| Novo componente ou feature            | **minor**                                          | `0.5.x` → `0.6.0-beta.1`                   |
| Breaking change (pré-1.0)             | **minor**                                          | `0.5.x` → `0.6.0-beta.1`                   |

### O que **não** fazer

- **Não** bumpa a cada commit — só quando for **publicar** no npm.
- **Não** republica a mesma versão no npm (artefato imutável); acumule micro-tasks e publique **uma** vez.
- **Não** use `1.0.0-beta.x` antes de ter tido `1.0.0` estável — fique em **`0.x-beta`** até congelar a API.

**Fluxo:** `npm run changeset` só quando a mudança entraria num release → merge em `master` → workflow **Release** abre PR de versão ou publica.

**Sair do beta:** `npx changeset pre exit` → release `1.0.0` na tag `latest`.

---

## 0.5.0-beta.1 — Adoção de SemVer + canal beta

### Changed

- Versão migrada de `0.4.4` para `0.5.0-beta.1` — primeira beta formal em **`0.x`** (antes da `1.0.0` estável).
- [Changesets](https://github.com/changesets/changesets) para versionamento por release, não por commit.
- Publicação na dist-tag **`beta`** exclusivamente até `changeset pre exit` e release **`1.0.0`** (`latest`).

---

### Fixed

- `VeoDrawer` `__panel`: `overflow: clip` após `overflow: hidden` (fallback). O painel não deve ser scrollport; `scrollIntoView` em conteúdo do `__body` podia definir `scrollTop` no painel e deslocar o header. `clip` impede esse scroll acidental em browsers que suportam.

- `VeoDrawer` e `VeoModal`: `<Teleport to="body">` agora usa `defer: true` (Vue 3.5+). Em alguns cenários — sobretudo viewport mobile com dois `<VeoDrawer>` montados em simultâneo no mesmo template (ex.: drawer de navegação `v-else` + drawer de feature aberto pelo `RouterView`) — o `<Teleport>` mostrava o `.veo-drawer` _inline_ no parent original em vez de mover para `body`. Resultado visível: o painel aparecia sem backdrop, “dentro” da página, sobre o conteúdo. Com `defer`, o teleport resolve o target depois do tick de mount, evitando o race condition.
- `VeoDrawer` e `VeoModal`: `defineOptions({ inheritAttrs: false })` + `v-bind="$attrs"` na raiz `.veo-drawer` / `.veo-modal`. Elimina o warning Vue _“Extraneous non-props attributes (class) … renders fragment or teleport root nodes”_ e faz com que `class`, `id`, `data-*` etc. passados ao componente apliquem-se ao nó real (necessário para seletores `:deep(.spy-x .veo-drawer__panel)` em apps consumidoras).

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
