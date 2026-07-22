import { generateJSON, generateHTML } from '@tiptap/html'
import { describe, it, expect } from 'vitest'

import { extensionsFor, DEFAULT_TOOLS, lostTagsOnConversion } from './schema'

import type { RichTextTool } from './RichText.types'

/** Ida e volta pelo schema — é o que o editor faz ao receber HTML. */
function through(html: string, tools: RichTextTool[]): string {
  const exts = extensionsFor(tools)
  return generateHTML(generateJSON(html, exts), exts)
}

describe('extensionsFor — a garantia estrutural', () => {
  it('tag fora de tools não sobrevive, e o texto dela fica', () => {
    // É o contrato inteiro do componente: o editor não consegue produzir o que
    // não foi pedido. Verificado contra o TipTap real antes deste plano existir.
    const sujo = '<h2>T</h2><p>ok <strong>b</strong> <a href="https://x">link</a></p>'
      + '<div style="color:red"><span class="c">span</span></div>'
      + '<table><tr><td>P</td></tr></table><script>alert(1)</script><p onclick="alert(2)">h</p>'
    const out = through(sujo, ['bold', 'heading2'])
    expect(out).not.toMatch(/<a[\s>]/)
    expect(out).not.toMatch(/<script/)
    expect(out).not.toMatch(/onclick/)
    expect(out).not.toMatch(/<table/)
    expect(out).not.toMatch(/style=/)
    expect(out).toContain('<strong>b</strong>')
    expect(out).toContain('link')   // o texto do link permanece
    expect(out).toContain('span')
  })

  it('sem bold, o negrito colado vira texto simples', () => {
    expect(through('<p><strong>x</strong></p>', ['italic'])).toBe('<p>x</p>')
  })

  it('com bold, o negrito sobrevive', () => {
    expect(through('<p><strong>x</strong></p>', ['bold'])).toBe('<p><strong>x</strong></p>')
  })

  it('o StarterKit NÃO vaza o que não foi pedido', () => {
    // O StarterKit vem com bold/italic/strike/underline/code/codeBlock/h1-h6/
    // listas/blockquote/hr/link LIGADOS. extensionsFor tem que desligar
    // explicitamente — omitir da lista não basta.
    const out = through(
      '<p><strong>b</strong><em>i</em><s>s</s><u>u</u><code>c</code></p>'
      + '<h1>h</h1><ul><li>l</li></ul><blockquote><p>q</p></blockquote><hr>',
      ['bold'],
    )
    expect(out).toContain('<strong>b</strong>')
    for (const tag of ['<em', '<s>', '<u>', '<code', '<h1', '<ul', '<blockquote', '<hr']) {
      expect(out).not.toContain(tag)
    }
  })

  it('heading só aceita os níveis pedidos', () => {
    const out = through('<h1>um</h1><h2>dois</h2><h3>tres</h3><h4>quatro</h4>', ['heading2', 'heading3'])
    expect(out).toContain('<h2>dois</h2>')
    expect(out).toContain('<h3>tres</h3>')
    expect(out).not.toContain('<h1')
    expect(out).not.toContain('<h4')
  })

  it('tabela só existe quando pedida', () => {
    const tabela = '<table><tbody><tr><td><p>P</p></td></tr></tbody></table>'
    expect(through(tabela, ['table'])).toContain('<table')
    expect(through(tabela, ['bold'])).not.toContain('<table')
  })

  it('imagem só existe quando pedida — não vem do StarterKit', () => {
    const img = '<img src="https://x/a.jpg">'
    expect(through(img, ['image'])).toContain('<img')
    expect(through(img, ['bold'])).not.toContain('<img')
  })

  it('link só existe quando pedido', () => {
    const link = '<p><a href="https://x">x</a></p>'
    expect(through(link, ['link'])).toMatch(/<a[\s>]/)
    expect(through(link, ['bold'])).not.toMatch(/<a[\s>]/)
  })

  it('tools vazio não estoura e devolve texto simples', () => {
    expect(() => extensionsFor([])).not.toThrow()
    expect(through('<p><strong>x</strong></p>', [])).toBe('<p>x</p>')
  })

  it('a conversão normaliza UMA vez e depois estabiliza', () => {
    // `<li>x</li>` vira `<li><p>x</p></li>` — o TipTap embrulha o conteúdo do
    // item de lista. Verificado: a partir da 1ª passada, o resultado é ponto fixo.
    const p1 = through('<ul><li>x</li></ul>', ['bulletList'])
    expect(p1).toBe('<ul><li><p>x</p></li></ul>')
    expect(through(p1, ['bulletList'])).toBe(p1)
  })

  it('DEFAULT_TOOLS não inclui link nem image', () => {
    // Ambos exigem decisão do consumidor: link porque nem todo destino aceita
    // âncora, image porque exige um destino de upload que o componente não tem.
    expect(DEFAULT_TOOLS).not.toContain('link')
    expect(DEFAULT_TOOLS).not.toContain('image')
  })
})

describe('lostTagsOnConversion', () => {
  it('nomeia as tags que não sobrevivem', () => {
    const perdidas = lostTagsOnConversion('<p>a</p><table><tbody><tr><td>x</td></tr></tbody></table>', ['bold'])
    expect(perdidas).toContain('table')
  })

  it('não nomeia o que sobrevive', () => {
    expect(lostTagsOnConversion('<p><strong>x</strong></p>', ['bold'])).toEqual([])
  })

  it('devolve vazio para entrada vazia', () => {
    expect(lostTagsOnConversion('', ['bold'])).toEqual([])
  })

  it('não acusa a normalização de lista como perda', () => {
    // `<li>x</li>` vira `<li><p>x</p></li>`: o HTML MUDA, mas nada se perdeu.
    // Confundir normalização com perda faria o aviso disparar à toa e treinar
    // o usuário a ignorá-lo.
    expect(lostTagsOnConversion('<ul><li>x</li></ul>', ['bulletList'])).toEqual([])
  })

  it('deduplica', () => {
    const perdidas = lostTagsOnConversion('<p><a href="#">1</a> <a href="#">2</a></p>', ['bold'])
    expect(perdidas.filter(t => t === 'a')).toHaveLength(1)
  })

  it('não acusa tag dentro de comentário HTML — nunca foi conteúdo vivo', () => {
    const perdidas = lostTagsOnConversion(
      '<p>a</p><!-- <table><tr><td>x</td></tr></table> -->',
      ['bold'],
    )
    expect(perdidas).toEqual([])
  })

  it('não acusa comentário condicional estilo Word/Google Docs', () => {
    const perdidas = lostTagsOnConversion(
      '<p>a</p><!--[if gte mso 9]><table><tr><td>x</td></tr></table><![endif]-->',
      ['bold'],
    )
    expect(perdidas).toEqual([])
  })

  it('não fica cego: tag perdida FORA do comentário continua reportada', () => {
    const perdidas = lostTagsOnConversion(
      '<table><tr><td>x</td></tr></table><!-- nada -->',
      ['bold'],
    )
    expect(perdidas).toContain('table')
  })

  it('comentário no meio do texto não atrapalha o que sobrevive', () => {
    expect(lostTagsOnConversion('<p>a<!-- c -->b</p>', ['bold'])).toEqual([])
  })
})
