import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.updateThis': '更新此笔记所在文件夹的索引',
  'command.updateAll': '创建或更新所有文件夹的索引',

  'notice.none': '这里没有可索引的内容：该文件夹已被排除、为空或无法更新。',
  'notice.updated': '文件夹索引已更新。',
  'notice.noFolders': '没有包含可索引笔记的文件夹。',
  'notice.counts': '索引：新建 {created}，更新 {updated}，已是最新 {same}。',

  'confirm.title': '更新文件夹索引',
  'confirm.message': '这将在 {count} 个文件夹中创建或更新索引笔记。只有文件夹索引标记之间的部分会改变，你在索引笔记中写的其他内容都会保留。',
  'confirm.cancel': '取消',
  'confirm.continue': '继续',

  'settings.autoUpdate.name': '保持索引最新',
  'settings.autoUpdate.desc': '当文件夹中的笔记被添加、删除或重命名时，更新该文件夹的索引笔记。',
  'settings.autoCreate.name': '创建缺失的索引',
  'settings.autoCreate.desc': '同时为没有索引笔记的文件夹创建索引笔记。默认关闭：可用命令一次性创建。',
  'settings.name.name': '索引笔记名称',
  'settings.name.desc': '用 {token} 表示文件夹名称。更改它不会重命名已有的索引。',
  'settings.order.name': '排序',
  'settings.order.asc': 'A 到 Z',
  'settings.order.desc': 'Z 到 A',
  'settings.foldersHeading.name': '文件夹标题',
  'settings.notesHeading.name': '笔记标题',
  'settings.heading.desc': '留空则为普通列表。',
  'settings.excluded.name': '排除的文件夹',
  'settings.excluded.desc': '每行一个。以 /* 结尾可同时跳过子文件夹，例如 {example}。',
};

export default zh;
