# @gabrielwasz/veo-ui

Design system **Vue 3** com componentes tipados, tokens CSS e estilos prontos para apps Vite/Vue.

> **Pré-release (beta)** — instale com `@beta` até o release `1.0.0`. A API pode mudar entre minors enquanto estabiliza.

**Documentação interativa (componentes, props, exemplos):** [Storybook](https://gabrielw18.github.io/veo-ui/)

**Feedback:** [Reportar bug](https://github.com/gabrielw18/veo-ui/issues/new?template=bug_report) · [Sugerir melhoria](https://github.com/gabrielw18/veo-ui/issues/new?template=feature_request)

---

## Requisitos

| Dependência | Versão |
|-------------|--------|
| [Vue](https://vuejs.org/) | `^3.5` |
| [Vite](https://vitejs.dev/) | recomendado (funciona em setups Vue 3 + bundler moderno) |

---

## Instalação

```bash
npm install @gabrielwasz/veo-ui@beta @solar-icons/vue
```

O pacote é publicado na dist-tag **`beta`**. Evite instalar sem `@beta` até existir release estável em `latest`.

### Dependências opcionais (por feature)

Instale apenas o que for usar:

| Feature | Pacotes |
|---------|---------|
| Gráficos (`VeoBarChart`, `VeoLineChart`, `VeoAreaChart`) | `chart.js` `vue-chartjs` |
| Carrosséis (`VeoCarousel`, `VeoMediaGallery`) | `embla-carousel` `embla-carousel-vue` |
| Hero com fade / autoplay | + `embla-carousel-fade` `embla-carousel-autoplay` |
| Editor de texto rico (`VeoRichText`) | `@tiptap/vue-3` `@tiptap/starter-kit` `@tiptap/extensions` `@tiptap/html` |
| + ferramenta `table` | `@tiptap/extension-table` |
| + ferramenta `image` | `@tiptap/extension-image` |

```bash
# Exemplo: app com tabelas + carrossel de produtos
npm install embla-carousel embla-carousel-vue embla-carousel-autoplay embla-carousel-fade

# Exemplo: app com VeoRichText (todas as ferramentas)
npm install @tiptap/vue-3 @tiptap/starter-kit @tiptap/extensions @tiptap/html \
  @tiptap/extension-table @tiptap/extension-image
```

> `@tiptap/html` é obrigatório mesmo sem `table`/`image`: o componente o usa para
> comparar o HTML com o schema (aviso de conversão e conformação ao alternar de
> modo). Nenhum outro pacote `@tiptap/*` o traz junto — sem ele, o import de
> `VeoRichText` falha na resolução.

---

## Início rápido

### 1. Estilos globais

Importe o CSS compilado **uma vez** no entry da aplicação (ex.: `main.ts`):

```ts
import { createApp } from 'vue'
import App from './App.vue'

import '@gabrielwasz/veo-ui/styles.css'

createApp(App).mount('#app')
```

### 2. Fontes (recomendado)

Os tokens usam **DM Sans** (UI), **Montserrat** (títulos) e **JetBrains Mono** (dados). Carregue no HTML ou via `@font-face`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link
  href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Montserrat:wght@700;800;900&display=swap"
  rel="stylesheet"
/>
```

### 3. Usar componentes

Importação **nomeada** — tree-shaking friendly, sem plugin global:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VeoButton, VeoCard, VeoInput } from '@gabrielwasz/veo-ui'

const email = ref('')
</script>

<template>
  <VeoCard title="Sign in">
    <VeoInput v-model="email" label="Email" type="email" placeholder="you@company.com" />
    <VeoButton label="Continue" variant="primary" />
  </VeoCard>
</template>
```

TypeScript: tipos de props são exportados pelo pacote (`ButtonProps`, `InputProps`, etc.).

---

## O que o pacote inclui

| Camada | Exemplos |
|--------|----------|
| **Primitivos** | `VeoButton`, `VeoBadge`, `VeoIcon`, `VeoAvatar`, `VeoSpinner` |
| **Formulários** | `VeoInput`, `VeoSelect`, `VeoCheckbox`, `VeoDatePicker`, `VeoFileUpload` |
| **Layout** | `VeoCard`, `VeoModal`, `VeoDrawer`, `VeoSidebar`, `VeoToast` |
| **Dados** | `VeoTable`, `VeoPagination`, `VeoKpiCard`, `VeoEmptyState` |
| **UI** | `VeoMenuItem`, `VeoCarousel`, `VeoCarouselSlide` |
| **Patterns** | `VeoListingCard`, `VeoMediaGallery`, `VeoTableToolbar` |
| **Composables** | `useTableState`, `useCarousel` |

Lista completa, variantes e props: **[Storybook](https://gabrielw18.github.io/veo-ui/)**.

---

## Customização (tema)

O pacote publica CSS com tokens `--veo-*`. Sobrescreva no projeto consumidor:

```css
:root {
  --veo-brand-default: #f05a28;
  --veo-brand-hover: #d44e20;
  --veo-font-body: 'Inter', sans-serif;
  --veo-font-display: 'Inter', sans-serif;
  --veo-radius-md: 6px;
}
```

### Dark mode

Aplique no elemento raiz:

```html
<html data-theme="dark">
```

Ou alterne em runtime: `document.documentElement.setAttribute('data-theme', 'dark')`.

---

## Exemplos por feature

### Carrossel

Requer peers Embla (ver tabela acima).

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VeoCarousel, VeoCarouselSlide } from '@gabrielwasz/veo-ui'

const index = ref(0)

const breakpoints = {
  '(min-width: 768px)':  { slidesToScroll: 2 },
  '(min-width: 1024px)': { slidesToScroll: 3 },
}
</script>

<template>
  <VeoCarousel
    v-model="index"
    show-arrows
    show-dots
    :breakpoints="breakpoints"
    aria-label="Featured items"
  >
    <VeoCarouselSlide v-for="n in 6" :key="n">
      <!-- conteúdo do slide -->
    </VeoCarouselSlide>
  </VeoCarousel>
</template>
```

Galeria com thumbnails: `VeoMediaGallery` — ver story **Patterns/MediaGallery** no Storybook.

### Tabela com estado

```ts
import { ref } from 'vue'
import { useTableState } from '@gabrielwasz/veo-ui'

const rows = ref([/* ... */])

const { paginatedRows, page, total, onSort, onPageChange } = useTableState({
  rows,
  perPage: 10,
})
```

### Ícones

Componentes internos usam `VeoIcon` (`@solar-icons/vue`). Opcionalmente configure defaults globais:

```ts
import { SolarIconsProvider } from '@solar-icons/vue'

app.use(SolarIconsProvider, {
  weight: 'Linear',
  size: 20,
  color: 'currentColor',
})
```

---

## Exports do pacote

| Import | Descrição |
|--------|-----------|
| `@gabrielwasz/veo-ui` | Componentes + composables + tipos |
| `@gabrielwasz/veo-ui/styles.css` | Tokens + estilos compilados |

---

## Desenvolvimento (este repositório)

```bash
git clone https://github.com/gabrielw18/veo-ui.git
cd veo-ui
npm install
npm run storybook    # http://localhost:6006
npm run validate     # lint + types + test + build
```

---

## Feedback e contribuições

Encontrou um bug, falta de acessibilidade ou comportamento estranho? Tem ideia de componente, prop ou melhoria na API?

| Ação | Link |
|------|------|
| **Reportar bug** | [Abrir issue de bug](https://github.com/gabrielw18/veo-ui/issues/new?template=bug_report) |
| **Sugerir melhoria** | [Abrir issue de sugestão](https://github.com/gabrielw18/veo-ui/issues/new?template=feature_request) |
| **Ver tudo** | [Issues no GitHub](https://github.com/gabrielw18/veo-ui/issues) |

Inclua versão do pacote (`npm list @gabrielwasz/veo-ui`), passos para reproduzir e, se possível, um trecho mínimo ou screenshot. Sugestões de API são bem-vindas — o pacote está em **beta** e o feedback ajuda a estabilizar antes do `1.0.0`.

Repositório: [github.com/gabrielw18/veo-ui](https://github.com/gabrielw18/veo-ui)

---

## Licença

MIT
