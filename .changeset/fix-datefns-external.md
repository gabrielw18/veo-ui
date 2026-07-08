---
"@gabrielwasz/veo-ui": patch
---

fix(build): externaliza `date-fns` e o subpath `maska/vue` — corrige ERR_MODULE_NOT_FOUND em SSR/serverless

Imports de SUBPATH de deps externalizadas (`date-fns/locale` no DatePicker, `maska/vue`
no Input) não eram cobertos pelas entradas de external com string exata (`'maska'` só casa
o bare specifier), então o `preserveModules` bundlava em `dist/node_modules/...` com um
caminho que o loader ESM do Node NÃO resolve em produção (Nuxt/Nitro serverless) → 500 em
toda rota que carrega o barril. Agora os externals usam regex (`/^maska(\/|$)/`,
`/^date-fns(\/|$)/`) e `date-fns` foi declarado em `dependencies`, então os imports viram
bare e resolvem do node_modules do consumidor.
