/**
 * Detecta texto de UI cravado (não vindo de `t()`) no `<template>` de um SFC.
 *
 * Caminha a AST de verdade (`@vue/compiler-sfc`), não regex — parse evita a
 * maioria dos falsos positivos. Acusa dois casos: nó de TEXTO com letra, e
 * ATRIBUTO user-facing com valor literal. Binding (`:title`) e interpolação
 * (`{{ }}`) passam. A lista de atributos é FECHADA de propósito: `viewBox`/`d`/
 * `fill` dos SVGs inline não são user-facing e não podem disparar.
 */
import { NodeTypes } from '@vue/compiler-core'
import { parse } from '@vue/compiler-sfc'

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
