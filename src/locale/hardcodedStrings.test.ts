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
