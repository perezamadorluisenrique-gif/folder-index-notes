import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.updateThis': 'このノートのフォルダー索引を更新',
  'command.updateAll': 'すべてのフォルダーの索引を作成または更新',

  'notice.none': 'ここには索引するものがありません。フォルダーが除外されているか、空か、更新できませんでした。',
  'notice.updated': 'フォルダーの索引を更新しました。',
  'notice.noFolders': '索引するノートを含むフォルダーがありません。',
  'notice.counts': '索引：作成 {created}、更新 {updated}、最新のまま {same}。',

  'confirm.title': 'フォルダー索引を更新',
  'confirm.message': '{count} 個のフォルダーで索引ノートを作成または更新します。変更されるのは索引マーカーの間の部分だけで、索引ノートに書いたそれ以外の内容はそのまま残ります。',
  'confirm.cancel': 'キャンセル',
  'confirm.continue': '続行',

  'settings.autoUpdate.name': '索引を最新に保つ',
  'settings.autoUpdate.desc': 'フォルダー内でノートが追加・削除・名前変更されたときに、そのフォルダーの索引ノートを更新します。',
  'settings.autoCreate.name': '不足している索引を作成',
  'settings.autoCreate.desc': '索引ノートがないフォルダーにも作成します。既定ではオフです。一度だけ作るにはコマンドを使ってください。',
  'settings.name.name': '索引ノートの名前',
  'settings.name.desc': 'フォルダー名には {token} を使います。変更しても既存の索引の名前は変わりません。',
  'settings.order.name': '並び順',
  'settings.order.asc': 'A → Z',
  'settings.order.desc': 'Z → A',
  'settings.foldersHeading.name': 'フォルダーの見出し',
  'settings.notesHeading.name': 'ノートの見出し',
  'settings.heading.desc': '空欄にすると単純なリストになります。',
  'settings.excluded.name': '除外するフォルダー',
  'settings.excluded.desc': '1 行に 1 つ。末尾に /* を付けるとサブフォルダーも除外します（例：{example}）。',
};

export default ja;
