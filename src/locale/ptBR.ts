import type { VeoMessages } from './messages'

export const ptBR: VeoMessages = {
  integrationStatus: { active: 'Ativo', syncError: 'Erro de sincronização', inactive: 'Inativo', syncing: 'Sincronizando' },
  integrationActions: { sync: 'Sincronizar', configure: 'Configurar' },
  inquiryStatus: { new: 'Novo', active: 'Ativo', won: 'Ganho', lost: 'Perdido' },
  listingStatus: { active: 'Ativo', pending: 'Pendente', draft: 'Rascunho', archived: 'Arquivado' },
  actions: { close: 'Fechar', closeModal: 'Fechar modal', closeDrawer: 'Fechar drawer', closeToast: 'Fechar notificação', edit: 'Editar', delete: 'Excluir' },
  search: { placeholder: 'Buscar...' },
  table: { emptyDescription: 'Tente ajustar os filtros ou adicione novos itens.' },
  richText: {
    bold: 'Negrito', italic: 'Itálico', underline: 'Sublinhado', strike: 'Tachado',
    heading2: 'Título', heading3: 'Subtítulo', heading4: 'Subtítulo menor',
    bulletList: 'Lista com marcadores', orderedList: 'Lista numerada', blockquote: 'Citação',
    horizontalRule: 'Linha divisória', table: 'Tabela', image: 'Imagem', link: 'Link',
    clearFormatting: 'Limpar formatação',
    toolbar: 'Ferramentas de formatação',
    sourceView: 'Ver HTML', visualView: 'Ver editor',
    sourceFieldName: 'Código HTML',
    conversionWarning: 'Ao abrir no editor visual, parte da formatação será perdida:',
  },
  fileUpload: {
    placeholder: 'Arraste arquivos aqui ou clique para escolher',
    browseLabel: 'Escolher arquivos',
    addMoreLabel: 'Adicionar mais',
    clearAllLabel: 'Limpar tudo',
  },
}
