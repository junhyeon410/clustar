"use client";

import { useState, type ReactNode } from "react";
import { TagTreeItem } from "@/components/composite/TagTreeItem";
import { useTags } from "@/lib/tags-store";
import { cn } from "@/lib/utils";

type TagTreeProps = {
  tagCounts: Record<string, number>;
  className?: string;
};

// 사이드 패널 태그 트리 (VIEW-02). 펼친 태그의 하위만 보이도록 트리를 한 줄 목록으로 편다
export function TagTree({ tagCounts, className }: TagTreeProps) {
  const { tags } = useTags();
  // 피그마 ML-01처럼 개발 › 프론트엔드까지 펼친 상태로 시작
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["dev", "frontend"]));
  const [selectedTagId, setSelectedTagId] = useState<string | null>(null);

  function toggle(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function renderTree(parentId: string | null, depth: 1 | 2 | 3): ReactNode[] {
    return tags
      .filter((tag) => tag.parentId === parentId)
      .flatMap((tag) => {
        const hasChildren = tags.some((t) => t.parentId === tag.id);
        const isExpanded = expanded.has(tag.id);
        return [
          <TagTreeItem
            key={tag.id}
            label={tag.name}
            color={tag.color}
            depth={depth}
            expansion={hasChildren ? (isExpanded ? "expanded" : "collapsed") : "leaf"}
            count={tagCounts[tag.id] ?? 0}
            state={selectedTagId === tag.id ? "selected" : "default"}
            onSelect={() => setSelectedTagId(tag.id)}
            onToggle={() => toggle(tag.id)}
          />,
          ...(hasChildren && isExpanded && depth < 3
            ? renderTree(tag.id, (depth + 1) as 2 | 3)
            : []),
        ];
      });
  }

  return <div className={cn("flex flex-col overflow-y-auto", className)}>{renderTree(null, 1)}</div>;
}
