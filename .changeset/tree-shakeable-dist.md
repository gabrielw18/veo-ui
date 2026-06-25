---
"@gabrielwasz/veo-ui": patch
---

fix(build): dist tree-shakeable (preserveModules) — importar 1 componente não puxa mais o bundle inteiro

O vite passa a emitir **um arquivo por módulo** (espelhando `src/`) e o `sideEffects`
marca só CSS, então o barril fica tree-shakeable: importar `VeoStack` pesa ~1KB e
**não arrasta** chart.js/embla/solar-icons — cada dep pesada vive só no chunk do
componente que a usa. Externaliza `@vuepic/vue-datepicker` e `maska` (deps já
instaladas no consumidor); dist 4.6M → 2.4M, CSS do datepicker preservado.

Sem mudança de API nem de CSS — `exports["."]` e `styles.css` idênticos. Aposenta o
D11: consumidores SSR/Lighthouse-sensíveis (ex.: apps/sites) podem usar os
componentes reais sem estourar o bundle.
