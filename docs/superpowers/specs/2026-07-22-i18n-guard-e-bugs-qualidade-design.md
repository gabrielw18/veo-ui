# Guard de i18n heurístico + bugs de qualidade — design

**Data:** 2026-07-22
**Repositório:** `~/Projects/veo-ui`
**Escopo:** três bugs de qualidade confirmados no código — dropzone com texto EN cravado, `:deep()` morto em `<style>` não-scoped, e o guard `no-hardcoded-strings` ser uma denylist que não pega string nova.

---

## 1. Os três bugs (confirmados)

1. **Dropzone em inglês.** `VeoFileUpload` tem 4 props de texto (`placeholder`, `browseLabel`, `addMoreLabel`, `clearAllLabel`) com **default em inglês** cravado no `withDefaults`. As props são overrideáveis, mas o app não as sobrescreve → a dropzone aparece em inglês.
2. **`:deep()` morto.** **Nenhum** dos 70 `<style>` do repo é `scoped` (0 de 70). `:deep()` fora de `scoped` é CSS inválido, descartado pelo navegador. 4 sítios reais: `SearchInput.vue` (`:deep(.veo-input__control)`) e os 3 gráficos (`:deep(canvas)`). ⚠️ O `RichText.vue` **já está certo** — o que a busca por `:deep(` pegou lá eram comentários explicando por que não usar.
3. **Guard é denylist.** `no-hardcoded-strings.test.ts` tem uma lista fixa `BANNED` de strings já conhecidas. Não detecta string nova — foi por isso que a dropzone passou.

## 2. Decisões

1. **Dropzone:** default da prop vira `undefined`; o valor efetivo é `props.x ?? t('fileUpload.x')`. Grupo `fileUpload` no locale (plano, 2 níveis).
2. **`:deep()`:** como o `<style>` é global, troca-se `:deep(.x)` por `.classe-raiz .x` — regra global escopada por convenção.
3. **Guard:** de denylist para **heurística sobre a AST do template** (via `@vue/compiler-sfc`), com um **baseline de catraca de mão única** para a dívida pré-existente.
4. **Fora de escopo:** migrar os ~27 componentes que já têm texto cravado. Isso é dívida que o baseline drena aos poucos.

## 3. Dropzone

As 4 props em `FileUpload.vue`:

```ts
// antes
withDefaults(defineProps<FileUploadProps>(), {
  placeholder: 'Drag files here or click to browse',
  browseLabel: 'Browse files',
  addMoreLabel: 'Add more',
  clearAllLabel: 'Clear all',
  // …
})
```

O default sai; o valor efetivo passa por `t()`:

```ts
const { t } = useVeoLocale()
const placeholderText = computed(() => props.placeholder ?? t('fileUpload.placeholder'))
// idem browseLabelText, addMoreLabelText, clearAllLabelText
```

Grupo novo em `messages.ts` (⚠️ **plano** — `VeoMessageKey` é mapped type não-recursivo de 2 níveis; terceiro nível estoura TS2589):

```ts
fileUpload: {
  placeholder: string; browseLabel: string; addMoreLabel: string; clearAllLabel: string
}
```

pt-BR: `'Arraste arquivos aqui ou clique para escolher'`, `'Escolher arquivos'`, `'Adicionar mais'`, `'Limpar tudo'`.

## 4. `:deep()`

| Arquivo | de | para |
|---|---|---|
| `SearchInput.vue` | `:deep(.veo-input__control)` | `.veo-search-input .veo-input__control` |
| `VeoLineChart.vue` | `:deep(canvas)` | `.veo-chart canvas` |
| `VeoAreaChart.vue` | `:deep(canvas)` | `.veo-chart canvas` |
| `VeoBarChart.vue` | `:deep(canvas)` | `.veo-chart canvas` |

⚠️ **Verificado:** os três gráficos usam a **mesma** classe raiz `.veo-chart` (não `.veo-line-chart` etc.). `SearchInput` usa `.veo-search-input`. Reconfirmar lendo o template antes de escrever. **Verificação** (é a classe de bug "estilo que não aplica"): no `dist/index.css` compilado, a regra passa a **aparecer** (antes era descartada); no Storybook, o efeito visível existe (`SearchInput` reserva espaço para o ícone; o canvas do gráfico recebe a regra).

## 5. O guard heurístico

### 5.1 A heurística (função pura)

`src/locale/hardcodedStrings.ts`:

```ts
export interface Violation { file: string; text: string; loc: string }
export function findHardcodedStrings(vueSource: string, filePath: string): Violation[]
```

Usa `@vue/compiler-sfc` (`parse` → `descriptor.template.ast`) e caminha a AST do `<template>`. **Não regex** — parse de verdade evita a maioria dos falsos positivos.

Acusa:
- **texto entre tags** com ≥1 letra que não é interpolação — nó de texto puro (`<span>Salvar</span>`), não `{{ … }}`, não nó só de símbolo/número/espaço;
- **atributo user-facing com literal** — lista **fechada**: `title`, `placeholder`, `aria-label`, `alt`. Binding (`:title="…"`) passa; literal (`title="Fechar"`) acusa.

Ignora (e cada um é teste do desenho):
- interpolação `{{ t('x') }}`, binding `:attr="t('x')"`;
- filho que é componente (`<VeoIcon/>`);
- número puro, símbolo, espaço;
- **os `<svg>`/`<path>` inline do Font Awesome** no `RichTextToolbar` — `viewBox`, `d`, `fill` não estão na lista fechada de atributos, e `<path>` não tem texto entre tags. Se a heurística acendesse esses paths, estaria errada.

### 5.2 O baseline (catraca de mão única)

`src/locale/hardcoded-strings-baseline.json` — a dívida pré-existente conhecida, `{ file, text }` por entrada. O orquestrador (`no-hardcoded-strings.test.ts`):

- **falha** se há violação **fora** do baseline (string nova) — pega a próxima dropzone;
- **falha** se uma entrada do baseline **não existe mais** (foi corrigida mas não removida do baseline) — força o baseline a só encolher;
- **passa** as que estão no baseline.

Dívida conhecida não bloqueia; dívida nova bloqueia; o baseline nunca envelhece com entradas mortas. Tocar num componente e migrar suas strings remove-as do baseline.

O baseline é **gerado**, não escrito à mão: um passo do plano roda a heurística uma vez sobre o estado já corrigido e captura o que ela acha.

## 6. Estrutura

```
src/locale/hardcodedStrings.ts             # heurística pura (parse + walk)
src/locale/hardcoded-strings-baseline.json # dívida conhecida (gerado, versionado)
src/locale/no-hardcoded-strings.test.ts    # reescrito: orquestrador heurística + baseline
src/locale/hardcodedStrings.test.ts        # NOVO: testa a função pura
src/locale/messages.ts, ptBR.ts            # grupo fileUpload
src/components/forms/FileUpload/FileUpload.vue
src/components/forms/SearchInput/SearchInput.vue
src/components/data/Chart/Veo{Line,Area,Bar}Chart.vue
```

## 7. Testes

**`findHardcodedStrings`** (o coração — o que impede o guard de virar ruído):
- acusa `<span>Salvar</span>` e `title="Fechar"`;
- **não** acusa `{{ t('x') }}`, `:title="t('x')"`;
- **não** acusa `<svg viewBox="0 0 384 512"><path d="M…" fill="currentColor"/></svg>` — o caso que valida o desenho;
- não acusa número/símbolo/espaço, nem filho-componente;
- reporta `file` e uma localização usável.

**Baseline:** string nova fora dele → falha; entrada morta no baseline → falha; entrada viva → passa.

**Dropzone:** o guard **não** acusa o `FileUpload.vue` corrigido (as 4 strings saíram para o locale).

## 8. Ordem de entrega

A dropzone é corrigida **antes** de gerar o baseline — senão as 4 strings dela entrariam no baseline e a correção as removeria, obrigando a mexer no baseline duas vezes. Ordem:

1. dropzone → locale;
2. os 4 `:deep()` → descendente;
3. heurística + orquestrador reescritos;
4. **gerar o baseline** com o estado já corrigido;
5. confirmar suíte verde.

Depois: changeset → `0.6.0-beta.17` → publish → app sobe para `.17`.

## 9. Fora de escopo

- Migrar os ~27 componentes do baseline. É a dívida que a catraca drena. Transformar em migração agora contraria a decisão de escopo.
- Tornar os `<style>` `scoped` — mudança de estratégia CSS do repo inteiro, não é este bug.
