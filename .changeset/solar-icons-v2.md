---
"@gabrielwasz/veo-ui": minor
---

fix(icons): atualiza `@solar-icons/vue` para 2.x — corrige `Error: <svg> attribute transform: Expected transform function, "none".` em TODO ícone da aplicação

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
