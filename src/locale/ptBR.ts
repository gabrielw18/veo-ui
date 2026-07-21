import type { VeoMessages } from './messages'

export const ptBR: VeoMessages = {
  integrationStatus: { active: 'Ativo', syncError: 'Erro de sincronização', inactive: 'Inativo', syncing: 'Sincronizando' },
  integrationActions: { sync: 'Sincronizar', configure: 'Configurar' },
  inquiryStatus: { new: 'Novo', active: 'Ativo', won: 'Ganho', lost: 'Perdido' },
  listingStatus: { active: 'Ativo', pending: 'Pendente', draft: 'Rascunho', archived: 'Arquivado' },
  actions: { close: 'Fechar', closeModal: 'Fechar modal', closeDrawer: 'Fechar drawer', closeToast: 'Fechar notificação', edit: 'Editar', delete: 'Excluir' },
  search: { placeholder: 'Buscar...' },
  table: { emptyDescription: 'Tente ajustar os filtros ou adicione novos itens.' },
}
