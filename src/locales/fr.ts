import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.updateThis': 'Mettre à jour l\'index du dossier de cette note',
  'command.updateAll': 'Créer ou mettre à jour les index de tous les dossiers',

  'notice.none': 'Rien à indexer ici : le dossier est exclu, vide ou n\'a pas pu être mis à jour.',
  'notice.updated': 'Index du dossier mis à jour.',
  'notice.noFolders': 'Aucun dossier contenant des notes à indexer.',
  'notice.counts': 'Index : {created} créés, {updated} mis à jour, {same} déjà à jour.',

  'confirm.title': 'Mettre à jour les index des dossiers',
  'confirm.message': 'Cela crée ou met à jour une note d\'index dans {count} dossiers. Seule la partie entre les marqueurs d\'index de dossier change ; tout le reste de ce que vous avez écrit dans une note d\'index est conservé.',
  'confirm.cancel': 'Annuler',
  'confirm.continue': 'Continuer',

  'settings.autoUpdate.name': 'Garder les index à jour',
  'settings.autoUpdate.desc': 'Met à jour la note d\'index d\'un dossier quand des notes y sont ajoutées, supprimées ou renommées.',
  'settings.autoCreate.name': 'Créer les index manquants',
  'settings.autoCreate.desc': 'Crée aussi une note d\'index dans les dossiers qui n\'en ont pas. Désactivé par défaut : utilisez la commande pour les créer une fois.',
  'settings.name.name': 'Nom de la note d\'index',
  'settings.name.desc': 'Utilisez {token} pour le nom du dossier. Le modifier ne renomme pas les index existants.',
  'settings.order.name': 'Ordre',
  'settings.order.asc': 'De A à Z',
  'settings.order.desc': 'De Z à A',
  'settings.foldersHeading.name': 'Titre des dossiers',
  'settings.notesHeading.name': 'Titre des notes',
  'settings.heading.desc': 'Laissez vide pour une liste simple.',
  'settings.excluded.name': 'Dossiers exclus',
  'settings.excluded.desc': 'Un par ligne. Terminez par /* pour ignorer aussi les sous-dossiers, par exemple {example}.',
};

export default fr;
