import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.updateThis': 'Actualizar el índice de la carpeta de esta nota',
  'command.updateAll': 'Crear o actualizar los índices de todas las carpetas',

  'notice.none': 'No hay nada que indexar aquí: la carpeta está excluida, vacía o no se pudo actualizar.',
  'notice.updated': 'Índice de la carpeta actualizado.',
  'notice.noFolders': 'No hay carpetas con notas que indexar.',
  'notice.counts': 'Índices: {created} creados, {updated} actualizados, {same} ya al día.',

  'confirm.title': 'Actualizar índices de carpetas',
  'confirm.message': 'Esto crea o actualiza una nota de índice en {count} carpetas. Solo cambia la parte entre las marcas del índice de carpeta; todo lo demás que hayas escrito en una nota de índice se conserva.',
  'confirm.cancel': 'Cancelar',
  'confirm.continue': 'Continuar',

  'settings.autoUpdate.name': 'Mantener los índices al día',
  'settings.autoUpdate.desc': 'Actualiza la nota de índice de una carpeta cuando se añaden, quitan o renombran notas en ella.',
  'settings.autoCreate.name': 'Crear los índices que falten',
  'settings.autoCreate.desc': 'También crea una nota de índice en las carpetas que no tienen. Desactivado por defecto: usa el comando para crearlas una vez.',
  'settings.name.name': 'Nombre de la nota de índice',
  'settings.name.desc': 'Usa {token} para el nombre de la carpeta. Cambiarlo no renombra los índices que ya tengas.',
  'settings.order.name': 'Orden',
  'settings.order.asc': 'De A a Z',
  'settings.order.desc': 'De Z a A',
  'settings.foldersHeading.name': 'Encabezado de carpetas',
  'settings.notesHeading.name': 'Encabezado de notas',
  'settings.heading.desc': 'Déjalo vacío para una lista simple.',
  'settings.excluded.name': 'Carpetas excluidas',
  'settings.excluded.desc': 'Uno por línea. Termina con /* para omitir también las subcarpetas, por ejemplo {example}.',
};

export default es;
