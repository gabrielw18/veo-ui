export interface PageProps {
  /** Título da página. Ausente (e sem slot #header/#title) = página sem header. */
  title?: string
  /** Linha de apoio abaixo do título. */
  caption?: string
  /** Remove o teto de largura — página full-bleed. */
  fluid?: boolean
  /**
   * Reserva espaço no rodapé para uma barra fixa inferior (ex.: barra de
   * seleção em massa), para que ela não cubra o fim do conteúdo.
   */
  reserveBottomBar?: boolean
}
