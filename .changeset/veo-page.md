---
"@gabrielwasz/veo-ui": minor
---

VeoPage: shell de página (largura com teto ajustável por `--veo-page-max-width`,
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
