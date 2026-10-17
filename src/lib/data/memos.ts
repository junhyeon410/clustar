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
  const [, month, day] = iso.split("-");
  return `${month}.${day}`;
}
