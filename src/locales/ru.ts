import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.updateThis': 'Обновить индекс папки этой заметки',
  'command.updateAll': 'Создать или обновить индексы во всех папках',

  'notice.none': 'Здесь нечего индексировать: папка исключена, пуста или не удалось её обновить.',
  'notice.updated': 'Индекс папки обновлён.',
  'notice.noFolders': 'Нет папок с заметками для индексации.',
  'notice.counts': 'Индексы: создано {created}, обновлено {updated}, уже актуальны {same}.',

  'confirm.title': 'Обновление индексов папок',
  'confirm.message': 'Будет создана или обновлена заметка-индекс в папках: {count}. Меняется только часть между маркерами индекса папки; всё остальное, что вы написали в заметке-индексе, сохраняется.',
  'confirm.cancel': 'Отмена',
  'confirm.continue': 'Продолжить',

  'settings.autoUpdate.name': 'Поддерживать индексы актуальными',
  'settings.autoUpdate.desc': 'Обновлять заметку-индекс папки, когда в ней добавляют, удаляют или переименовывают заметки.',
  'settings.autoCreate.name': 'Создавать недостающие индексы',
  'settings.autoCreate.desc': 'Также создавать заметку-индекс в папках, где её нет. По умолчанию выключено: используйте команду, чтобы создать их один раз.',
  'settings.name.name': 'Название заметки-индекса',
  'settings.name.desc': 'Используйте {token} для названия папки. Изменение не переименует уже существующие индексы.',
  'settings.order.name': 'Порядок',
  'settings.order.asc': 'От А до Я',
  'settings.order.desc': 'От Я до А',
  'settings.foldersHeading.name': 'Заголовок для папок',
  'settings.notesHeading.name': 'Заголовок для заметок',
  'settings.heading.desc': 'Оставьте пустым для обычного списка.',
  'settings.excluded.name': 'Исключённые папки',
  'settings.excluded.desc': 'По одному в строке. Добавьте /* в конце, чтобы пропустить и вложенные папки, например {example}.',
};

export default ru;
