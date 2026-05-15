/**
 * Bloqueia rolagem global do documento de forma robusta. Suporta múltiplos
 * consumidores (drawers/modais aninhados) via contador interno e restaura
 * exatamente o que estava em `style` antes do primeiro lock.
 *
 * Evita layout shift causado pela barra de rolagem desaparecendo ao aplicar
 * `overflow: hidden` no `<html>`/`<body>` compensando com `padding-right`.
 */

let lockCount = 0
let savedBodyOverflow = ''
let savedHtmlOverflow = ''
let savedBodyPaddingRight = ''

export function lockDocumentScroll(): void {
  if (typeof document === 'undefined') return

  if (lockCount === 0) {
    const doc = document.documentElement
    const body = document.body
    const scrollbarWidth = window.innerWidth - doc.clientWidth

    savedBodyOverflow = body.style.overflow
    savedHtmlOverflow = doc.style.overflow
    savedBodyPaddingRight = body.style.paddingRight

    if (scrollbarWidth > 0) {
      const current = parseFloat(getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${current + scrollbarWidth}px`
    }

    body.style.overflow = 'hidden'
    doc.style.overflow = 'hidden'
  }

  lockCount++
}

export function unlockDocumentScroll(): void {
  if (typeof document === 'undefined') return
  if (lockCount <= 0) return

  lockCount--

  if (lockCount === 0) {
    document.body.style.overflow = savedBodyOverflow
    document.documentElement.style.overflow = savedHtmlOverflow
    document.body.style.paddingRight = savedBodyPaddingRight
  }
}
