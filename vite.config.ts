/// <reference types="vitest/config" />
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { resolve } from 'path'

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import vue from '@vitejs/plugin-vue'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    dts({
      insertTypesEntry: true,
      exclude: ['**/*.stories.ts', '**/main.ts', '**/App.vue'],
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/variables" as *; @use "@/styles/mixins" as *; @use "@/styles/typography" as *;`,
      },
    },
  },
  build: {
    cssCodeSplit: false,
    lib: {
      entry: resolve(dirname, 'src/index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'vue',
        // regex (não string exata): desde a 2.x o pacote só expõe ícones via
        // subpath (`@solar-icons/vue/dynamic`, `/linear`, etc.) — o barrel raiz
        // não tem mais os ícones. A string exata `'@solar-icons/vue'` só casava
        // o import antigo; com ela sozinha os subpaths eram bundlados inteiros
        // no dist (~2500 ícones, 73MB) em vez de resolvidos no node_modules do
        // consumidor. Mesma classe do bug já corrigido no `maska` abaixo.
        /^@solar-icons\/vue(\/|$)/,
        'chart.js',
        'vue-chartjs',
        'embla-carousel',
        'embla-carousel-vue',
        'embla-carousel-autoplay',
        'embla-carousel-fade',
        // dependencies (instaladas no consumidor) — externalizar evita bundlá-las
        // no dist; o CSS do datepicker (subpath /dist/*.css) não casa e segue no index.css.
        '@vuepic/vue-datepicker',
        // regex (não string exata): o Input importa o subpath `maska/vue`, que
        // `'maska'` sozinho NÃO casa → o subpath era bundlado com caminho quebrado.
        /^maska(\/|$)/,
        // date-fns: o DatePicker importa `date-fns/locale` (ptBR). Sem externalizar,
        // o preserveModules bundla em dist/node_modules/date-fns/... com um caminho
        // que o loader ESM do Node NÃO resolve em produção (SSR/serverless) → 500.
        // Externalizado + declarado em dependencies, resolve do node_modules do consumidor.
        /^date-fns(\/|$)/,
        // TipTap (RichText): `@tiptap/starter-kit` arrasta uma dezena de subpacotes
        // (`@tiptap/core`, `@tiptap/extension-*`, `@tiptap/extensions`) e cada um
        // deles importa `@tiptap/pm/*` (o pacote pm reexporta prosemirror-view,
        // prosemirror-model etc. — ~140KB só o prosemirror-view). Regex no
        // namespace inteiro cobre tudo isso de uma vez; string exata por subpacote
        // ficaria obsoleta a cada extensão nova que o StarterKit passar a puxar.
        /^@tiptap\//,
        // linkifyjs: usado internamente por `@tiptap/extension-link` (import bare,
        // sem subpath).
        'linkifyjs',
      ],
      // Correção de um comentário anterior que dizia que `@tiptap/html` podia
      // sair do dist por tree-shaking, porque só seria usado por uma função
      // interna e não reexportada. É FALSO: `lostTagsOnConversion`
      // (`schema.ts`) usa `generateHTML`/`generateJSON` e é chamada por
      // `RichText.vue` na alternância de modo — o import é vivo e chega ao dist
      // (`dist/components/forms/RichText/schema.js`). Nenhum dos outros pacotes
      // `@tiptap/*` o traz junto, então ele é declarado como peer OPCIONAL no
      // `package.json`, como os demais do TipTap. Nada a fazer aqui além da
      // regex de `external` acima, que já o cobre.
      output: {
        // D11: um arquivo por módulo (espelha src) → o barril fica tree-shakeable.
        // Importar VeoStack não arrasta o módulo Chart (logo, nem chart.js/embla):
        // cada dep pesada vive só no chunk do componente que a usa.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        exports: 'named',
        assetFileNames: 'index.[ext]',
      },
    },
    sourcemap: true,
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({ configDir: path.join(dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
          pool: 'forks',
          singleFork: true,
        },
      },
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/**/*.test.ts'],
        },
      },
    ],
  },
})
