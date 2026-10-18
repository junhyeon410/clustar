import { currentUser, memos, openTabs } from "@/mocks/memos";
import { tags } from "@/mocks/tags";
import type { Memo, Tag } from "@/lib/types";

// 화면은 이 함수들로만 데이터를 읽는다. 나중에 mock을 실제 API로 바꿀 때 여기만 고친다

export function getMemos(): Memo[] {
  return memos;
}

export function getTags(): Tag[] {
  return tags;
}

export function getOpenTabs() {
  return openTabs;
}

export function getCurrentUser() {
  return currentUser;
}

// 태그 칩 라벨. 하위 태그는 "개발 › 프론트엔드"처럼 바로 위 태그를 붙인다 (피그마 ML-01)
export function getTagLabel(tag: Tag, allTags: Tag[]): string {
  const parent = allTags.find((t) => t.id === tag.parentId);
  return parent ? `${parent.name} › ${tag.name}` : tag.name;
}

// 태그별 메모 수. 하위 태그에 달린 메모도 위 태그 개수에 더한다
export function getTagCounts(allMemos: Memo[], allTags: Tag[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const memo of allMemos) {
    const counted = new Set<string>();
    for (const tagId of memo.tagIds) {
      let tag = allTags.find((t) => t.id === tagId);
      while (tag && !counted.has(tag.id)) {
        counted.add(tag.id);
        counts[tag.id] = (counts[tag.id] ?? 0) + 1;
        tag = allTags.find((t) => t.id === tag?.parentId);
      }
    }
  }
  return counts;
}

// "2026-10-08" → "10.08" (피그마 목록 날짜 표기)
export function formatShortDate(iso: string): string {
  const [, month, day] = iso.slice(0, 10).split("-");
  return `${month}.${day}`;
}

export function getMemo(id: string): Memo | undefined {
  return memos.find((memo) => memo.id === id);
}

// 최상위 태그부터 그 태그까지의 이름 (경로 표시용: 개발 › 프론트엔드)
export function getTagPath(tagId: string, allTags: Tag[]): string[] {
  const path: string[] = [];
  let tag = allTags.find((t) => t.id === tagId);
  while (tag) {
    path.unshift(tag.name);
    tag = allTags.find((t) => t.id === tag?.parentId);
  }
  return path;
}

function getRootTagId(tagId: string, allTags: Tag[]): string | undefined {
  let tag = allTags.find((t) => t.id === tagId);
  while (tag?.parentId) tag = allTags.find((t) => t.id === tag?.parentId);
  return tag?.id;
}

// AI 추천 메모 mock (AI-15): 최상위 태그를 공유하는 메모를 최신순으로 3개.
// 실제 추천 기준(태그 공유, 내용 유사도 등)은 개발 확인 필요 (기능 명세서)
export function getRecommendations(memoId: string | null, tagIds: string[]) {
  const roots = new Set(tagIds.map((id) => getRootTagId(id, tags)).filter(Boolean));
  if (roots.size === 0) return [];
  return memos
    .filter((memo) => memo.id !== memoId)
    .map((memo) => ({ memo, root: memo.tagIds.map((id) => getRootTagId(id, tags)).find((r) => roots.has(r)) }))
    .filter((item) => item.root)
    .slice(0, 3)
    .map(({ memo, root }) => ({
      id: memo.id,
      title: memo.title,
      meta: `${tags.find((t) => t.id === root)?.name} · ${formatMonthDay(memo.updatedAt)}`,
    }));
}

// "2026-10-02" → "10월 2일"
export function formatMonthDay(iso: string): string {
  const [, month, day] = iso.slice(0, 10).split("-").map(Number);
  return `${month}월 ${day}일`;
}

// "2026-10-08T21:40" → "2026년 10월 8일 21:40" (메모 생성일)
export function formatDateTime(iso: string): string {
  const [date, time = "00:00"] = iso.split("T");
  const [year, month, day] = date.split("-").map(Number);
  return `${year}년 ${month}월 ${day}일 ${time.slice(0, 5)}`;
}
