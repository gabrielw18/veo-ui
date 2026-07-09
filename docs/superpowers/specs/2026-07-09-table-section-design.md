# VeoTableSection — Design

> Wrapper de seção de tabela que padroniza o ritmo vertical (header → tabela → footer)
> usando tokens de espaçamento, reduzindo decisões ad-hoc e "alucinação de layout".

## Motivação

No início de telas do erp-shop-integrator há inconsistência de espaçamento entre
título/ações, filtros/inputs e a tabela — mesmo existindo o design system. Hoje as
páginas montam esse cabeçalho manualmente:

- `execucoes.vue` usa `<VeoCard>` + um `.panel-toolbar` com CSS local (ad-hoc).
- `envios.vue` usa `<VeoTableToolbar>` solto dentro de `<VeoCard>`.

O DS já tem as peças (`VeoPageHeader`, `VeoTableToolbar`, `VeoTable`), mas **nada é dono
do ritmo vertical** entre elas. `VeoTableSection` preenche essa lacuna.

## Papel e princípio

Wrapper que orquestra **espaçamento e composição** — não desenha superfície (sem borda,
fundo ou padding de card; o consumidor pode envolver em `VeoCard` se quiser).

Mecanismo central: **um único `gap` de flex-column entre as regiões**.

- Espaçamento sempre igual e tokenizado — impossível divergir na hora.
- Regiões ausentes **colapsam sozinhas** (sem subtítulo / filtros / footer → sem gap
  sobrando), sem `v-if` de margem no consumidor.

```
<section class="veo-table-section">   ← display:flex; flex-direction:column; gap: token
  __header    → título / eyebrow / subtítulo   +   #actions (CTA à direita)
  __toolbar   → <VeoTableToolbar>  (#filters, #filter-actions, #bulk-actions)
  __body      → <slot/>  (a <VeoTable>)
  __footer    → #footer  (paginação, contadores…)
</section>
```

## API

### Props (`TableSectionProps`)

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `title` | `string` | — | Título da seção (fallback do slot `#title`) |
| `subtitle` | `string` | — | Legenda abaixo do título (fallback de `#subtitle`) |
| `eyebrow` | `string` | — | Rótulo mono acima do título |
| `gap` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ritmo vertical entre regiões → tokens de espaçamento |
| `selectedCount` | `number` | `0` | Encaminhado ao `VeoTableToolbar` interno (bulk-actions) |
| `titleTag` | `'h2' \| 'h3' \| 'h4'` | `'h2'` | Nível semântico do título (a página já tem `<h1>` no PageHeader) |

### Slots

| Slot | Destino | Descrição |
|---|---|---|
| `#title` | header | Fallback para prop `title` |
| `#subtitle` | header | Fallback para prop `subtitle` |
| `#actions` | header (direita) | CTA primário na linha do título |
| `#filters` | `VeoTableToolbar #filters` | Inputs de filtro |
| `#filter-actions` | `VeoTableToolbar #actions` | Ações junto aos filtros |
| `#bulk-actions` | `VeoTableToolbar #bulk-actions` | Ações em massa (com `selectedCount`) |
| default | `__body` | A `<VeoTable>` (ou qualquer corpo) |
| `#footer` | `__footer` | Paginação / contadores / ações de rodapé |

### Renderização condicional

- `__header` só renderiza se houver `title` / `eyebrow` / `subtitle` / slot `#actions`.
- `__toolbar` só renderiza se houver slot `#filters` / `#filter-actions` / `#bulk-actions`.
- `__footer` só renderiza se houver slot `#footer`.
- O `gap` da flex-column cuida do espaçamento entre as regiões presentes.

## Ritmo vertical (tokens)

Um `gap` único por seção, mapeado a tokens existentes em `_variables.scss`:

| `gap` | Token | px |
|---|---|---|
| `sm` | `--veo-space-3` | 12 |
| `md` (default) | `--veo-space-4` | 16 |
| `lg` | `--veo-space-6` | 24 |

Espaçamento **interno** do header (título → subtítulo) permanece apertado e independente
(`--veo-space-1`), como no `VeoPageHeader`. O footer herda o mesmo `gap` da seção,
resolvendo o espaçamento da paginação.

## Compatibilidade — não quebrar o que existe

- `VeoTableToolbar`, `VeoPageHeader`, `VeoTable` permanecem intactos e exportados; nenhuma
  prop alterada.
- `VeoTableSection` é **aditivo**: novo diretório em `patterns/`, novo export em
  `src/index.ts`.
- Internamente reusa `VeoTableToolbar` — bulk-actions / `selectedCount` continuam com a
  lógica já testada.
- Migração das páginas do erp é opcional e gradual.

## Entregáveis

- `src/components/patterns/TableSection/` com `TableSection.vue`, `TableSection.types.ts`,
  `TableSection.stories.ts`, `index.ts`.
- Stories (documentação executável do padrão): `Playground`, `Full`, `TitleOnly`,
  `WithBulkActions`, `FooterOnly`.
- Export em `src/index.ts`.
- Changeset `minor` (novo componente) → `changeset version` → commit → `npm publish
  --tag beta` → push.

## Fora de escopo

- Não altera `VeoTable`, `VeoTableToolbar` ou `VeoPageHeader`.
- Não faz refactor das páginas do erp-shop-integrator (fica como uso de referência).
- Não introduz superfície de card; composição com `VeoCard` fica a cargo do consumidor.
