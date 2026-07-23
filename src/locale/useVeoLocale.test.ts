import { createApp } from 'vue'

import { describe, it, expect } from 'vitest'

import { ptBR } from './ptBR'

import { VeoUI, useVeoLocale, mergeMessages } from './index'

/** Roda `useVeoLocale()` no contexto de injeção de uma app (sem montar/DOM). */
function withLocale(locale?: typeof ptBR) {
  const app = createApp({})
  if (locale) app.use(VeoUI, { locale })
  return app.runWithContext(() => useVeoLocale())
}

describe('useVeoLocale', () => {
  it('sem provider: cai no bundle ptBR embutido', () => {
    expect(withLocale().t('integrationStatus.active')).toBe('Ativo')
  })
  it('com VeoUI(ptBR): resolve a chave', () => {
    expect(withLocale(ptBR).t('integrationStatus.syncError')).toBe('Erro de sincronização')
  })
  it('override por mergeMessages', () => {
    const custom = mergeMessages(ptBR, { integrationStatus: { active: 'Ligado' } })
    const api = withLocale(custom)
    expect(api.t('integrationStatus.active')).toBe('Ligado')
    expect(api.t('integrationStatus.inactive')).toBe('Inativo') // não-sobrescrito segue base
  })
  it('interpolação {param}', () => {
    // usa uma chave existente com token — inserimos um token temporário via merge
    const custom = mergeMessages(ptBR, { table: { emptyDescription: 'Nada para {q}.' } })
    expect(withLocale(custom).t('table.emptyDescription', { q: 'busca' })).toBe('Nada para busca.')
  })
  it('chave inexistente devolve a própria chave (defensivo)', () => {
    // @ts-expect-error chave inválida propositalmente
    expect(withLocale().t('nope.nada')).toBe('nope.nada')
  })
})

describe('locale do RichText', () => {
  it('traz os rótulos da barra em pt-BR', () => {
    expect(ptBR.richText.bold).toBe('Negrito')
    expect(ptBR.richText.table).toBe('Tabela')
    expect(ptBR.richText.sourceView).toBe('Ver HTML')
  })

  it('avisa sobre perda na conversão', () => {
    expect(ptBR.richText.conversionWarning).toContain('editor visual')
  })
})

describe('locale do FileUpload', () => {
  it('traz os rótulos da dropzone em pt-BR', () => {
    expect(ptBR.fileUpload.placeholder).toBe('Arraste arquivos aqui ou clique para escolher')
    expect(ptBR.fileUpload.browseLabel).toBe('Escolher arquivos')
    expect(ptBR.fileUpload.addMoreLabel).toBe('Adicionar mais')
    expect(ptBR.fileUpload.clearAllLabel).toBe('Limpar tudo')
  })
})
