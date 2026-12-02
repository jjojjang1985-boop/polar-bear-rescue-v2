/**
 * 반 코드: 선생님이 링크 뒤에 ?반=해솔초4-2 처럼 붙여 나눠 주면
 * 그 링크로 들어온 학생은 그 반 명예의 전당에만 기록된다.
 * 한 번 들어오면 이 기기에 기억해서, 다음에 반 코드 없이 들어와도 같은 반으로 이어진다.
 * ?반= 처럼 비워 두면 반 코드를 지운다.
 */
const ROOM_KEY = 'pbr-room';
const PARAM_NAMES = ['반', 'class', 'room'];

export function cleanRoom(raw: string): string {
  return raw
    .trim()
    .replace(/[^\p{L}\p{N}\-_ ]/gu, '')
    .replace(/\s+/g, ' ')
    .slice(0, 20);
}

function readRoom(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    for (const p of PARAM_NAMES) {
      if (params.has(p)) {
        const r = cleanRoom(params.get(p) || '');
        if (r) localStorage.setItem(ROOM_KEY, r);
        else localStorage.removeItem(ROOM_KEY);
        return r;
      }
    }
    return cleanRoom(localStorage.getItem(ROOM_KEY) || '');
  } catch {
    return '';
  }
}

export const ROOM = readRoom();

/** 반마다 따로 쓰는 이 기기 기록 저장 이름 */
export const BOARD_KEY = ROOM ? `pbr-board-v1::${ROOM}` : 'pbr-board-v1';

/** 반 링크 만들기 */
export function roomLink(room: string): string {
  const base = window.location.origin + window.location.pathname;
  const r = cleanRoom(room);
  return r ? `${base}?반=${r.replace(/ /g, "%20")}` : base;
}
