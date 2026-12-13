import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.updateThis': '이 노트의 폴더 색인 업데이트',
  'command.updateAll': '모든 폴더의 색인 생성 또는 업데이트',

  'notice.none': '색인할 항목이 없습니다. 폴더가 제외되었거나 비어 있거나 업데이트할 수 없습니다.',
  'notice.updated': '폴더 색인을 업데이트했습니다.',
  'notice.noFolders': '색인할 노트가 있는 폴더가 없습니다.',
  'notice.counts': '색인: 생성 {created}, 업데이트 {updated}, 이미 최신 {same}.',

  'confirm.title': '폴더 색인 업데이트',
  'confirm.message': '폴더 {count}개에서 색인 노트를 생성하거나 업데이트합니다. 폴더 색인 표시 사이의 부분만 바뀌며, 색인 노트에 직접 쓴 다른 내용은 그대로 유지됩니다.',
  'confirm.cancel': '취소',
  'confirm.continue': '계속',

  'settings.autoUpdate.name': '색인을 최신 상태로 유지',
  'settings.autoUpdate.desc': '폴더에서 노트가 추가, 삭제 또는 이름 변경될 때 해당 폴더의 색인 노트를 업데이트합니다.',
  'settings.autoCreate.name': '없는 색인 만들기',
  'settings.autoCreate.desc': '색인 노트가 없는 폴더에도 색인 노트를 만듭니다. 기본값은 꺼짐이며, 한 번만 만들려면 명령을 사용하세요.',
  'settings.name.name': '색인 노트 이름',
  'settings.name.desc': '폴더 이름에는 {token}을 사용하세요. 바꿔도 이미 있는 색인의 이름은 바뀌지 않습니다.',
  'settings.order.name': '정렬',
  'settings.order.asc': 'A → Z',
  'settings.order.desc': 'Z → A',
  'settings.foldersHeading.name': '폴더 제목',
  'settings.notesHeading.name': '노트 제목',
  'settings.heading.desc': '비워 두면 일반 목록이 됩니다.',
  'settings.excluded.name': '제외할 폴더',
  'settings.excluded.desc': '한 줄에 하나씩. /*로 끝내면 하위 폴더도 건너뜁니다(예: {example}).',
};

export default ko;
