---
"@gabrielwasz/veo-ui": minor
---

feat(layout): VeoStack, VeoCluster e VeoGrid + tier de gap `2xs`

Primitivas de composição de layout (flex/grid) com gap por token e prop `as`
para preservar a tag semântica (ul/dl/nav). `VeoCluster` cobre `justify`/`wrap`/
`baseline` — o que o `VeoRow` (grid 12-col) não faz; `VeoGrid` faz colunas fixas
(`cols`) ou auto-ajustáveis (`min` + `fit` para auto-fit vs auto-fill).

Adiciona o tier de gap `2xs` (= `--veo-space-1`) na escala compartilhada, também
disponível no `VeoRow`. Mudança aditiva — nada existente quebra.
