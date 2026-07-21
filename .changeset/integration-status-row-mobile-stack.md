---
"@gabrielwasz/veo-ui": patch
---

fix(IntegrationStatusRow): empilha verticalmente em telas estreitas (≤560px)

Adiciona `@media (max-width: 560px)` que troca o layout de linha para coluna (identidade → meta → ações). Sem o breakpoint, as colunas `__meta`/`__actions` (`flex-shrink: 0`) espremiam a identidade a ~0px e o nome/descrição quebravam uma palavra por linha em mobile. Só CSS; sem mudança de API.
