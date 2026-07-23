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
function hasLetter(s: string): boolean {
  return /\p{L}/u.test(s)
}

export function findHardcodedStrings(vueSource: string, filePath: string): Violation[] {
  const { descriptor } = parse(vueSource, { filename: filePath })
  const root = descriptor.template?.ast
  if (!root) return []

  const violations: Violation[] = []
  const attrSet = new Set<string>(USER_FACING_ATTRS)

  function visit(node: RootNode | TemplateChildNode) {
    if (node.type === NodeTypes.TEXT) {
      const text = node.content
      if (text && hasLetter(text)) {
        violations.push({ file: filePath, text: text.trim(), loc: `linha ${node.loc.start.line}` })
      }
      return
    }
    if (node.type === NodeTypes.ELEMENT) {
      const el = node as ElementNode
      for (const prop of el.props) {
        // ATTRIBUTE (6) = literal; DIRECTIVE (7, `:title`) = binding, ignora.
        if (prop.type === NodeTypes.ATTRIBUTE && attrSet.has(prop.name)) {
          const value = prop.value?.content
          if (value && hasLetter(value)) {
            violations.push({ file: filePath, text: value.trim(), loc: `linha ${prop.loc.start.line}` })
          }
        }
      }
    }
    // desce nos filhos de ROOT e ELEMENT
    const children = (node as RootNode | ElementNode).children
    if (children) for (const c of children) visit(c)
  }

  visit(root)
  return violations
}
