// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.updateThis': 'Update this note\'s folder index',
  'command.updateAll': 'Create or update indexes in all folders',

  // Notices
  'notice.none': 'Nothing to index here: the folder is excluded, empty or could not be updated.',
  'notice.updated': 'Folder index updated.',
  'notice.noFolders': 'No folders with notes to index.',
  'notice.counts': 'Indexes: {created} created, {updated} updated, {same} already current.',

  // Confirmation
  'confirm.title': 'Update folder indexes',
  'confirm.message': 'This creates or updates an index note in {count} folders. Only the part between the folder-index markers changes; anything else you wrote in an index note stays.',
  'confirm.cancel': 'Cancel',
  'confirm.continue': 'Continue',

  // Settings
  'settings.autoUpdate.name': 'Keep indexes current',
  'settings.autoUpdate.desc': 'Update a folder\'s index note when notes are added, removed or renamed in it.',
  'settings.autoCreate.name': 'Create missing indexes',
  'settings.autoCreate.desc': 'Also create an index note in a folder that has none. Off by default: use the command to create them once.',
  'settings.name.name': 'Index note name',
  'settings.name.desc': 'Use {token} for the folder name. Changing it does not rename indexes you already have.',
  'settings.order.name': 'Order',
  'settings.order.asc': 'A to Z',
  'settings.order.desc': 'Z to A',
  'settings.foldersHeading.name': 'Folders heading',
  'settings.notesHeading.name': 'Notes heading',
  'settings.heading.desc': 'Leave empty for a plain list.',
  'settings.excluded.name': 'Excluded folders',
  'settings.excluded.desc': 'One per line. End with /* to skip the subfolders too, for example {example}.',
} as const;

export default en;
