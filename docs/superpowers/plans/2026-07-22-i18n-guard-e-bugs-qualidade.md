# Guard de i18n heurístico + bugs de qualidade — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** consertar a dropzone em inglês e os `:deep()` mortos, e trocar o guard de i18n de denylist por uma heurística sobre a AST do template com baseline de catraca de mão única.

**Architecture:** conserto mecânico da dropzone (default → `t()`) e dos 4 `:deep()` (→ seletor descendente com a classe raiz); guard reescrito como função pura sobre a AST do `@vue/compiler-sfc`, com um baseline JSON gerado que só encolhe.

**Tech Stack:** Vue 3, TypeScript, Vitest (`environment: 'node'`), `@vue/compiler-sfc` / `@vue/compiler-core`, changesets.

**⚠️ Repositório: `~/Projects/veo-ui`** — NÃO o `erp-shop-integrator`.

**Spec:** `docs/superpowers/specs/2026-07-22-i18n-guard-e-bugs-qualidade-design.md`.

## Global Constraints

- **Código em inglês** (identificadores, arquivos, classes CSS); **comentários e mensagens de commit em pt-BR**.
- **Texto de UI nunca hardcoded** — vem de `useVeoLocale().t('chave')`. `useVeoLocale()` faz fallback embutido para `ptBR` sem provider, então `t()` funciona em teste.
- **Grupo de locale é PLANO** (2 níveis). `VeoMessageKey` é mapped type não-recursivo; terceiro nível estoura TS2589 (comentário em `src/locale/messages.ts` explica).
- Gates: `npm run validate` (= `lint` + `type-check` + `test` + `build`); um arquivo: `npx vitest run --project unit <caminho>`.
- Testes unitários rodam com `environment: 'node'`.
- ⚠️ Outra sessão pode estar no repo com worktree em `.claude/worktrees/`. Não tocar; `eslint .` acusa erros pré-existentes de lá — usar `npx eslint src/`.
- 🛑 **NÃO PUBLICAR** sem autorização explícita — o publish é a última task e fica com o coordenador.

## Fatos da AST verificados executando (2026-07-22) — não re-verificar

`@vue/compiler-sfc` `parse(src).descriptor.template.ast`; tipos de nó em `@vue/compiler-core` `NodeTypes` (usar os nomes, não os números):

- `NodeTypes.ROOT` (0), `NodeTypes.ELEMENT` (1) — `.tag`, `.props`, `.children`.
- `NodeTypes.TEXT` (2) — nó de texto puro, `.content` é a string crua.
- `NodeTypes.INTERPOLATION` (5) — `{{ … }}`, **não** é texto cravado.
- `NodeTypes.ATTRIBUTE` (6) — atributo literal: `.name`, `.value?.content`.
- `NodeTypes.DIRECTIVE` (7) — binding (`:title`, `v-bind`): `.name === 'bind'`, `.arg?.content` = nome do atributo. **Binding não é literal — ignora.**
- `<svg viewBox="…" fill="…"><path d="…"/></svg>`: `viewBox`/`fill`/`d` são ATTRIBUTE (6) com nome **fora** da lista fechada; `<path>` não tem filho TEXT. Por isso os SVGs do Font Awesome não disparam — é o caso que valida o desenho.

---

### Task 1: Dropzone → locale

**Files:**
- Modify: `src/components/forms/FileUpload/FileUpload.vue`
- Modify: `src/locale/messages.ts`, `src/locale/ptBR.ts`
- Test: `src/locale/useVeoLocale.test.ts` (acrescentar)

**Interfaces:**
- Produces: chaves `fileUpload.{placeholder,browseLabel,addMoreLabel,clearAllLabel}`.

- [ ] **Step 1: Teste do locale que falha**

Acrescentar a `src/locale/useVeoLocale.test.ts`:

```ts
describe('locale do FileUpload', () => {
  it('traz os rótulos da dropzone em pt-BR', () => {
    expect(ptBR.fileUpload.placeholder).toBe('Arraste arquivos aqui ou clique para escolher')
    expect(ptBR.fileUpload.browseLabel).toBe('Escolher arquivos')
    expect(ptBR.fileUpload.addMoreLabel).toBe('Adicionar mais')
    expect(ptBR.fileUpload.clearAllLabel).toBe('Limpar tudo')
  })
})
```

Se o arquivo importar `ptBR` de outro caminho, seguir o que já está lá.

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run --project unit src/locale/useVeoLocale.test.ts`
Esperado: FAIL — `fileUpload` não existe em `ptBR`.

- [ ] **Step 3: Acrescentar o grupo ao tipo**

Em `src/locale/messages.ts`, dentro de `VeoMessages` (grupo **plano**):

```ts
  fileUpload: { placeholder: string; browseLabel: string; addMoreLabel: string; clearAllLabel: string }
```

- [ ] **Step 4: Preencher o pt-BR**

Em `src/locale/ptBR.ts`:

```ts
  fileUpload: {
    placeholder: 'Arraste arquivos aqui ou clique para escolher',
    browseLabel: 'Escolher arquivos',
    addMoreLabel: 'Adicionar mais',
    clearAllLabel: 'Limpar tudo',
  },
```

- [ ] **Step 5: Trocar os defaults por `t()` no componente**

Em `src/components/forms/FileUpload/FileUpload.vue`:

1. no `withDefaults`, **remover** as 4 linhas de default de `placeholder`/`browseLabel`/`addMoreLabel`/`clearAllLabel` (as props seguem opcionais, default `undefined`);
2. importar e usar o locale:

```ts
import { useVeoLocale } from '@/locale'
const { t } = useVeoLocale()
const placeholderText = computed(() => props.placeholder ?? t('fileUpload.placeholder'))
const browseLabelText = computed(() => props.browseLabel ?? t('fileUpload.browseLabel'))
const addMoreLabelText = computed(() => props.addMoreLabel ?? t('fileUpload.addMoreLabel'))
const clearAllLabelText = computed(() => props.clearAllLabel ?? t('fileUpload.clearAllLabel'))
```

3. no template, trocar cada uso de `placeholder`/`browseLabel`/`addMoreLabel`/`clearAllLabel` pelo `*Text` correspondente. **Ler o template inteiro** e trocar todas as ocorrências (não só a primeira). Se algum uso for `{{ placeholder }}` vira `{{ placeholderText }}`; se for `:aria-label="browseLabel"` vira `:aria-label="browseLabelText"`.

- [ ] **Step 6: Rodar até passar**

Run: `npx vitest run --project unit src/locale/`
Esperado: PASS. Conferir também que nenhum uso cru das 4 props sobrou no template:

```bash
grep -nE "\{\{ *(placeholder|browseLabel|addMoreLabel|clearAllLabel) *\}\}|=\"(placeholder|browseLabel|addMoreLabel|clearAllLabel)\"" src/components/forms/FileUpload/FileUpload.vue
```

Esperado: nenhuma linha (todas viraram `*Text`).

- [ ] **Step 7: Gates e commit**

```bash
npm run type-check && npx eslint src/ && npx vitest run --project unit
git add src/components/forms/FileUpload/ src/locale/messages.ts src/locale/ptBR.ts src/locale/useVeoLocale.test.ts
git commit -m "fix(FileUpload): textos da dropzone vêm do locale (default undefined + t())"
```

---

### Task 2: `:deep()` morto → seletor descendente

**Files:**
- Modify: `src/components/forms/SearchInput/SearchInput.vue`
- Modify: `src/components/data/Chart/VeoLineChart.vue`, `VeoAreaChart.vue`, `VeoBarChart.vue`

**Interfaces:** nenhuma nova.

- [ ] **Step 1: Confirmar as classes raiz**

Ler o `<template>` de cada arquivo e confirmar a classe raiz. **Verificado na spec:** `SearchInput` = `.veo-search-input`; os **três** gráficos usam a **mesma** `.veo-chart` (não `.veo-line-chart`). Reconfirmar antes de escrever — se divergir, usar a real.

- [ ] **Step 2: Trocar no SearchInput**

Em `src/components/forms/SearchInput/SearchInput.vue`, no `<style>`:

```css
/* de */   :deep(.veo-input__control) { … }
/* para */ .veo-search-input .veo-input__control { … }
```

Manter o corpo da regra intacto — só o seletor muda.

- [ ] **Step 3: Trocar nos 3 gráficos**

Em cada um de `VeoLineChart.vue`, `VeoAreaChart.vue`, `VeoBarChart.vue`:

```css
/* de */   :deep(canvas) { … }
/* para */ .veo-chart canvas { … }
```

- [ ] **Step 4: Verificar no CSS compilado que a regra passou a existir**

```bash
npm run build
grep -o "veo-search-input .veo-input__control" dist/index.css | head -1
grep -o "veo-chart canvas" dist/index.css | head -1
```

Esperado: cada `grep` acha a regra. **Antes** desta task, o `dist/index.css` continha `:deep(...)` literal (regra inválida, descartada pelo navegador) ou nada — agora contém o seletor válido. Confirmar também que **não** sobrou `:deep(` no `dist`:

```bash
grep -c ":deep(" dist/index.css
```

Esperado: `0` (ou só ocorrências de outros componentes fora desta task, se houver — mas os 4 desta task não podem aparecer).

- [ ] **Step 5: Conferir no Storybook (olho humano)**

```bash
npm run test
```

O projeto `storybook` do Vitest renderiza as stories em navegador real. Se houver `play` que verifique o `SearchInput` (padding do ícone) ou o gráfico (canvas dimensionado), confirmar que passa. Descrever no relatório o que a story mostra — em especial que o `SearchInput` reserva espaço para o ícone (o efeito que o `:deep()` morto deveria dar e não dava).

- [ ] **Step 6: Gates e commit**

```bash
npm run type-check && npx eslint src/ && npx vitest run --project unit
git add src/components/forms/SearchInput/ src/components/data/Chart/
git commit -m "fix(css): :deep() morto vira seletor descendente (style do repo não é scoped)"
```

---

### Task 3: A heurística (`findHardcodedStrings`)

O coração. Função pura, testável isolada.

**Files:**
- Create: `src/locale/hardcodedStrings.ts`
- Test: `src/locale/hardcodedStrings.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export interface Violation { file: string; text: string; loc: string }
  export function findHardcodedStrings(vueSource: string, filePath: string): Violation[]
  export const USER_FACING_ATTRS: readonly string[]  // ['title','placeholder','aria-label','alt']
  ```

- [ ] **Step 1: Escrever os testes que falham**

Criar `src/locale/hardcodedStrings.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { findHardcodedStrings } from './hardcodedStrings'

function textos(src: string): string[] {
  return findHardcodedStrings(`<template>${src}</template>`, 'X.vue').map(v => v.text.trim())
}

describe('findHardcodedStrings — o que acusa', () => {
  it('texto entre tags com letra', () => {
    expect(textos('<span>Salvar</span>')).toContain('Salvar')
  })

  it('atributo user-facing com literal', () => {
    expect(textos('<button title="Fechar"></button>')).toContain('Fechar')
    expect(textos('<input placeholder="Buscar" />')).toContain('Buscar')
    expect(textos('<div aria-label="Menu"></div>')).toContain('Menu')
    expect(textos('<img alt="Foto" />')).toContain('Foto')
  })
})

describe('findHardcodedStrings — o que NÃO acusa', () => {
  it('interpolação t()', () => {
    expect(textos('<span>{{ t(\'x\') }}</span>')).toEqual([])
  })

  it('binding :attr', () => {
    expect(textos('<button :title="t(\'x\')"></button>')).toEqual([])
    expect(textos('<button :title="algumaVar"></button>')).toEqual([])
  })

  it('os SVG inline do Font Awesome (o caso que valida o desenho)', () => {
    const svg = '<svg viewBox="0 0 384 512" fill="currentColor"><path d="M1 2 3 4"/></svg>'
    expect(textos(svg)).toEqual([])
  })

  it('número, símbolo e espaço puros', () => {
    expect(textos('<span>123</span>')).toEqual([])
    expect(textos('<span>·</span>')).toEqual([])
    expect(textos('<span>   </span>')).toEqual([])
  })

  it('atributo NÃO user-facing com literal (class, type, viewBox)', () => {
    expect(textos('<div class="veo-card" />')).toEqual([])
    expect(textos('<input type="text" />')).toEqual([])
  })

  it('texto misturado com interpolação — a parte de texto conta', () => {
    // <p>Total: {{ n }}</p> — "Total:" é texto cravado, deve acusar
    expect(textos('<p>Total: {{ n }}</p>')).toContain('Total:')
  })
})

describe('findHardcodedStrings — forma da violação', () => {
  it('reporta o arquivo', () => {
    const v = findHardcodedStrings('<template><span>Oi</span></template>', 'Comp.vue')
    expect(v[0]!.file).toBe('Comp.vue')
  })
})
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx vitest run --project unit src/locale/hardcodedStrings.test.ts`
Esperado: FAIL — não resolve `./hardcodedStrings`.

- [ ] **Step 3: Implementar**

Criar `src/locale/hardcodedStrings.ts`:

```ts
/**
 * Detecta texto de UI cravado (não vindo de `t()`) no `<template>` de um SFC.
 *
 * Caminha a AST de verdade (`@vue/compiler-sfc`), não regex — parse evita a
 * maioria dos falsos positivos. Acusa dois casos: nó de TEXTO com letra, e
 * ATRIBUTO user-facing com valor literal. Binding (`:title`) e interpolação
 * (`{{ }}`) passam. A lista de atributos é FECHADA de propósito: `viewBox`/`d`/
 * `fill` dos SVGs inline não são user-facing e não podem disparar.
 */
import { parse } from '@vue/compiler-sfc'
import { NodeTypes } from '@vue/compiler-core'
import type { TemplateChildNode, RootNode, ElementNode } from '@vue/compiler-core'

export interface Violation { file: string; text: string; loc: string }

/** Atributos cujo valor é lido pelo usuário. Lista FECHADA. */
export const USER_FACING_ATTRS = ['title', 'placeholder', 'aria-label', 'alt'] as const

/** Tem ao menos uma letra (unicode)? Número/símbolo/espaço puros não contam. */
function temLetra(s: string): boolean {
  return /\p{L}/u.test(s)
}

export function findHardcodedStrings(vueSource: string, filePath: string): Violation[] {
  const { descriptor } = parse(vueSource, { filename: filePath })
  const root = descriptor.template?.ast
  if (!root) return []

  const violacoes: Violation[] = []
  const attrSet = new Set<string>(USER_FACING_ATTRS)

  function visitar(node: RootNode | TemplateChildNode) {
    if (node.type === NodeTypes.TEXT) {
      const texto = node.content
      if (texto && temLetra(texto)) {
        violacoes.push({ file: filePath, text: texto.trim(), loc: `linha ${node.loc.start.line}` })
      }
      return
    }
    if (node.type === NodeTypes.ELEMENT) {
      const el = node as ElementNode
      for (const prop of el.props) {
        // ATTRIBUTE (6) = literal; DIRECTIVE (7, `:title`) = binding, ignora.
        if (prop.type === NodeTypes.ATTRIBUTE && attrSet.has(prop.name)) {
          const valor = prop.value?.content
          if (valor && temLetra(valor)) {
            violacoes.push({ file: filePath, text: valor.trim(), loc: `linha ${prop.loc.start.line}` })
          }
        }
      }
    }
    // desce nos filhos de ROOT e ELEMENT
    const filhos = (node as RootNode | ElementNode).children
    if (filhos) for (const c of filhos) visitar(c)
  }

  visitar(root)
  return violacoes
}
```

Se a tipagem de `descriptor.template.ast` ou dos nós divergir da forma acima (versão do `@vue/compiler-sfc` instalada), **ler os tipos reais** em `node_modules/@vue/compiler-core/dist/*.d.ts` e ajustar — a lógica (TEXT com letra; ATTRIBUTE na lista fechada) não muda, só os nomes de campo se necessário.

- [ ] **Step 4: Rodar até passar**

Run: `npx vitest run --project unit src/locale/hardcodedStrings.test.ts`
Esperado: PASS, todos os casos — em especial o do SVG.

- [ ] **Step 5: Gates e commit**

```bash
npm run type-check && npx eslint src/ && npx vitest run --project unit
git add src/locale/hardcodedStrings.ts src/locale/hardcodedStrings.test.ts
git commit -m "feat(locale): heurística de texto cravado sobre a AST do template"
```

---

### Task 4: Baseline + orquestrador (o guard reescrito)

**Files:**
- Create: `src/locale/hardcoded-strings-baseline.json`
- Modify: `src/locale/no-hardcoded-strings.test.ts` (reescrito)

**Interfaces:**
- Consumes: `findHardcodedStrings` (Task 3).

- [ ] **Step 1: Reescrever o orquestrador**

Substituir o corpo de `src/locale/no-hardcoded-strings.test.ts` (que hoje usa a denylist `BANNED`) por:

```ts
/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest'
import { findHardcodedStrings, type Violation } from './hardcodedStrings'
import baseline from './hardcoded-strings-baseline.json'

// import.meta.glob (built-in do Vite/Vitest) — o projeto não tem @types/node,
// então node:fs quebraria o type-check. glob eager + raw resolve em build time.
const files = import.meta.glob('/src/components/**/*.vue', {
  query: '?raw', import: 'default', eager: true,
}) as Record<string, string>

/** Chave estável de uma violação: arquivo + texto. */
function chave(v: { file: string; text: string }): string {
  return `${v.file} :: ${v.text}`
}

const baselineSet = new Set((baseline as Array<{ file: string; text: string }>).map(chave))

// Todas as violações atuais do repo.
const atuais: Violation[] = []
for (const [path, src] of Object.entries(files)) {
  // normaliza o path do glob (/src/...) para o formato do baseline (src/...)
  const rel = path.replace(/^\//, '')
  for (const v of findHardcodedStrings(src, rel)) atuais.push(v)
}
const atuaisSet = new Set(atuais.map(chave))

describe('guard de texto cravado (heurística + baseline)', () => {
  it('nenhuma violação NOVA fora do baseline', () => {
    const novas = atuais.filter(v => !baselineSet.has(chave(v)))
    expect(
      novas.map(chave),
      `texto de UI cravado novo (migre para t() ou, se legítimo, justifique):\n${novas.map(chave).join('\n')}`,
    ).toEqual([])
  })

  it('o baseline só encolhe: nenhuma entrada morta', () => {
    // Uma entrada do baseline que não existe mais foi corrigida — remova-a do JSON.
    const mortas = [...baselineSet].filter(k => !atuaisSet.has(k))
    expect(
      mortas,
      `entradas do baseline já corrigidas — remova do hardcoded-strings-baseline.json:\n${mortas.join('\n')}`,
    ).toEqual([])
  })
})
```

- [ ] **Step 2: Gerar o baseline com o estado JÁ corrigido**

⚠️ Ordem crítica (spec §8): a dropzone (Task 1) e os `:deep()` (Task 2) já foram corrigidos — então o baseline gerado agora **não** conterá as strings da dropzone. Gerar via um **teste vitest descartável** — mesmo `import.meta.glob` do guard, resolve TS sem depender de `tsx`, e `node:fs` funciona em runtime no env `node` (só o type-check reclamaria, e um arquivo one-off deletado antes do commit não é gate).

Criar `src/locale/_gerar-baseline.test.ts` (temporário):

```ts
// @vitest-environment node
/// <reference types="vite/client" />
import { it } from 'vitest'
import { writeFileSync } from 'node:fs'
import { findHardcodedStrings } from './hardcodedStrings'

const files = import.meta.glob('/src/components/**/*.vue', {
  query: '?raw', import: 'default', eager: true,
}) as Record<string, string>

it('gera o baseline', () => {
  const viol: Array<{ file: string; text: string }> = []
  for (const [path, src] of Object.entries(files)) {
    const rel = path.replace(/^\//, '')
    for (const v of findHardcodedStrings(src, rel)) viol.push({ file: v.file, text: v.text })
  }
  const uniq = [...new Map(viol.map(v => [`${v.file}::${v.text}`, v])).values()]
    .sort((a, b) => (a.file + a.text).localeCompare(b.file + b.text))
  writeFileSync('src/locale/hardcoded-strings-baseline.json', JSON.stringify(uniq, null, 2) + '\n')
  console.log(`baseline: ${uniq.length} entradas`)
})
```

Rodar e depois **deletar o arquivo**:

```bash
npx vitest run --project unit src/locale/_gerar-baseline.test.ts
rm src/locale/_gerar-baseline.test.ts
```

**Confirmar** que o baseline gerado **não** contém `FileUpload.vue` com as strings da dropzone (elas foram para o locale na Task 1):

```bash
grep -c "Drag files\|Browse files\|Arraste arquivos" src/locale/hardcoded-strings-baseline.json
```

Esperado: `0`. **O importante:** o baseline sai da própria `findHardcodedStrings`, não é escrito à mão. Se o `rm` for esquecido, o arquivo `_gerar-baseline.test.ts` reescreveria o baseline a cada `npm run test` — por isso ele é deletado antes do commit.

- [ ] **Step 3: Rodar o guard e ver verde**

Run: `npx vitest run --project unit src/locale/no-hardcoded-strings.test.ts`
Esperado: PASS — todas as violações atuais estão no baseline; nenhuma nova; nenhuma morta.

- [ ] **Step 4: Provar que a catraca morde (mutação manual)**

Prova de que o guard pega string nova e entrada morta:

1. acrescentar temporariamente `<span>String Nova Cravada</span>` a um componente qualquer (ex.: `src/components/primitives/Spinner/Spinner.vue`), rodar o guard → o teste "nenhuma violação NOVA" **falha** nomeando a string. Reverter.
2. acrescentar uma entrada falsa ao baseline (`{ "file": "src/xxx.vue", "text": "não existe" }`), rodar → o teste "o baseline só encolhe" **falha** nomeando a entrada morta. Reverter.

Relatar as duas saídas no report.

- [ ] **Step 5: Gates e commit**

```bash
npm run type-check && npx eslint src/ && npx vitest run --project unit
git add src/locale/hardcoded-strings-baseline.json src/locale/no-hardcoded-strings.test.ts
git commit -m "feat(locale): guard vira heurística + baseline de catraca de mão única"
```

---

### Task 5: Changeset e publicação

**Files:**
- Create: `.changeset/<nome>.md`

- [ ] **Step 1: Gates completos**

```bash
npm run validate
```

Esperado: `lint`, `type-check`, `test`, `build` limpos. (Se `eslint .` bater no worktree da outra sessão, rodar os quatro passos individualmente com `npx eslint src/`.)

- [ ] **Step 2: Changeset**

```bash
npx changeset
```

**patch** (correção de bugs + ferramenta interna, sem mudar API pública — a dropzone só muda o *default*, que era overrideável). Descrição em pt-BR: `fix(FileUpload): textos da dropzone no locale; :deep() morto corrigido; guard de i18n vira heurística com baseline`.

```bash
git add .changeset/ && git commit -m "chore(changeset): i18n guard + bugs de qualidade"
```

- [ ] **Step 3: 🛑 PARAR — publicação é do coordenador**

**NÃO** rodar `version:packages`, `release` nem `git push`. Reportar que está pronto para publicar; o coordenador confirma com o dono (publish é irreversível) e faz a `0.6.0-beta.17`.

---

## Encerramento

- [ ] Após publicado (pelo coordenador): app sobe para `0.6.0-beta.17` — a dropzone em português chega à tela do cadastro.
- [ ] Registrar no ledger o tamanho do baseline (nº de entradas) — é a dívida de i18n que a catraca vai drenar, componente a componente, conforme forem tocados.
- [ ] Follow-up não-bloqueante: os ~27 componentes do baseline são a dívida conhecida; migrá-los é trabalho futuro, um por vez, fora deste plano.
