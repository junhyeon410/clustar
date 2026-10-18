"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { tagColors } from "@/components/base/TagChip";
import type { Tag } from "@/lib/types";

// 앱 전체가 함께 보는 태그 목록. 사이드 패널 트리와 TagPicker가 같은 목록을 쓴다.
// mock이라 새로 만든 태그는 새로고침하면 사라진다
type TagsStore = {
  tags: Tag[];
  // 부모가 있으면 그 아래(색 상속), 없으면 최상위(쓰지 않은 색 자동 배정)로 만든다
  addTag: (name: string, parentId: string | null) => Tag;
};

const TagsContext = createContext<TagsStore | null>(null);

export function TagsProvider({ initialTags, children }: { initialTags: Tag[]; children: ReactNode }) {
  const [tags, setTags] = useState(initialTags);

  function addTag(name: string, parentId: string | null): Tag {
    const parent = tags.find((t) => t.id === parentId);
    const usedColors = new Set(tags.filter((t) => !t.parentId).map((t) => t.color));
    const palette = tagColors.filter((c) => c !== "default");
    const color = parent?.color ?? palette.find((c) => !usedColors.has(c)) ?? palette[tags.length % palette.length];
    const tag: Tag = { id: `tag-${Date.now()}`, name, parentId: parent?.id ?? null, color };
    setTags((prev) => [...prev, tag]);
    return tag;
  }

  return <TagsContext.Provider value={{ tags, addTag }}>{children}</TagsContext.Provider>;
}

export function useTags() {
  const store = useContext(TagsContext);
  if (!store) throw new Error("useTags는 TagsProvider 안에서만 쓸 수 있다");
  return store;
}

// 태그 깊이 (최상위 1, 상위 2, 하위 3)
export function getTagDepth(tag: Tag, tags: Tag[]): 1 | 2 | 3 {
  let depth = 1;
  let current = tag;
  while (current.parentId) {
    const parent = tags.find((t) => t.id === current.parentId);
    if (!parent) break;
    current = parent;
    depth++;
  }
  return Math.min(depth, 3) as 1 | 2 | 3;
}
