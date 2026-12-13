import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.updateThis': 'Atualizar o índice da pasta desta nota',
  'command.updateAll': 'Criar ou atualizar os índices de todas as pastas',

  'notice.none': 'Nada para indexar aqui: a pasta está excluída, vazia ou não pôde ser atualizada.',
  'notice.updated': 'Índice da pasta atualizado.',
  'notice.noFolders': 'Nenhuma pasta com notas para indexar.',
  'notice.counts': 'Índices: {created} criados, {updated} atualizados, {same} já atualizados.',

  'confirm.title': 'Atualizar índices de pastas',
  'confirm.message': 'Isto cria ou atualiza uma nota de índice em {count} pastas. Só muda a parte entre os marcadores de índice de pasta; tudo o mais que você escreveu numa nota de índice permanece.',
  'confirm.cancel': 'Cancelar',
  'confirm.continue': 'Continuar',

  'settings.autoUpdate.name': 'Manter os índices atualizados',
  'settings.autoUpdate.desc': 'Atualiza a nota de índice de uma pasta quando notas são adicionadas, removidas ou renomeadas nela.',
  'settings.autoCreate.name': 'Criar índices ausentes',
  'settings.autoCreate.desc': 'Também cria uma nota de índice em pastas que não têm. Desativado por padrão: use o comando para criá-las uma vez.',
  'settings.name.name': 'Nome da nota de índice',
  'settings.name.desc': 'Use {token} para o nome da pasta. Alterá-lo não renomeia os índices que você já tem.',
  'settings.order.name': 'Ordem',
  'settings.order.asc': 'De A a Z',
  'settings.order.desc': 'De Z a A',
  'settings.foldersHeading.name': 'Título das pastas',
  'settings.notesHeading.name': 'Título das notas',
  'settings.heading.desc': 'Deixe vazio para uma lista simples.',
  'settings.excluded.name': 'Pastas excluídas',
  'settings.excluded.desc': 'Um por linha. Termine com /* para ignorar também as subpastas, por exemplo {example}.',
};

export default ptBR;
