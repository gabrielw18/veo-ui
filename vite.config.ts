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
        '@solar-icons/vue',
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
      // `@tiptap/html` (usado só por `lostTagsOnConversion`, função interna do
      // schema, não reexportada no barril público) ficava de fora do dist porque
      // o Rollup enxergava o módulo inteiro (bundlado) e provava que nada dele
      // sobrevivia ao tree-shaking. Ao externalizar `@tiptap/*` acima, o Rollup
      // deixa de conseguir provar isso — módulo externo é assumido com side
      // effects por padrão — e passa a manter `import "@tiptap/html"` morto no
      // chunk, exigindo do consumidor um pacote que não é peerDependency. Marcar
      // side-effects:false só para esse id restaura o corte.
      treeshake: {
        moduleSideEffects: (id: string) => id !== '@tiptap/html',
      },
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
