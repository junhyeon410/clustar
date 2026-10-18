import type { EditorMemo } from "./MemoEditor";

// 새 메모. 생성일은 페이지를 연 시각
export function newMemo(now: string): EditorMemo {
  return { memoId: null, title: "", body: "", tagIds: [], createdAt: now, attachments: [] };
}
