import pluginVue from 'eslint-plugin-vue'
import pluginImport from 'eslint-plugin-import'
import pluginStorybook from 'eslint-plugin-storybook'
import tseslint from 'typescript-eslint'
import vueParser from 'vue-eslint-parser'

export default [
  // `.claude/**`: worktrees de sessão de agente vivem aí (cópia inteira do
  // repo). Sem este ignore, `eslint .` lintava a cópia e reportava centenas de
  // erros de código que já está na master — travando o gate por engano.
  { ignores: ['dist/**', 'storybook-static/**', 'node_modules/**', '.claude/**', '!.storybook'] },

  ...pluginVue.configs['flat/recommended'].map(config => ({
    ...config,
    files: ['**/*.vue'],
  })),

  {
    files: ['**/*.ts', '**/*.vue'],

    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        sourceType: 'module',
        extraFileExtensions: ['.vue'],
      },
    },

    plugins: {
      vue: pluginVue,
      import: pluginImport,
      '@typescript-eslint': tseslint.plugin,
    },

    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
    },

    rules: {
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],

      // Primitives are intentionally single-word (Badge, Button, Input…)
      'vue/multi-word-component-names': 'off',

      // Formatting is handled by the project's code style, not ESLint
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/html-indent': 'off',

      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-based'],
      'vue/no-unused-vars': 'error',
      'vue/no-unused-refs': 'error',
      'vue/no-v-html': 'warn',
      'vue/require-v-for-key': 'error',
      'vue/no-use-v-if-with-v-for': 'error',
      'vue/html-self-closing': ['error', {
        html: { void: 'always', normal: 'never', component: 'always' },
        svg: 'always',
      }],

      'import/order': ['error', {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'type'],
        pathGroups: [
          { pattern: 'vue', group: 'external', position: 'before' },
          { pattern: '@/**', group: 'internal' },
        ],
        pathGroupsExcludedImportTypes: ['type'],
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
      }],

      'import/no-duplicates': 'error',
      'import/first': 'error',
      'import/newline-after-import': ['error', { count: 1 }],

      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': ['error', {
        prefer: 'type-imports',
        fixStyle: 'inline-type-imports',
      }],
    },
  },

  ...pluginStorybook.configs['flat/recommended'],
]
