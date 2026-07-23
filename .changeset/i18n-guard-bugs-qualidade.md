---
"@gabrielwasz/veo-ui": patch
---

fix(FileUpload): textos da dropzone vêm do locale (default undefined + t()); :deep() morto vira seletor descendente (os <style> do repo não são scoped) — corrige de quebra o SearchInput que mirava a classe inexistente .veo-input__control; guard de i18n deixa de ser denylist e vira heurística sobre a AST do template (@vue/compiler-sfc) com baseline de catraca de mão única (dívida conhecida não bloqueia, string nova bloqueia, baseline só encolhe).
