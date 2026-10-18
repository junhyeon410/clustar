"use client";

import { useState, type ReactNode } from "react";
import { Avatar } from "@/components/base/Avatar";
import { Divider } from "@/components/base/Divider";
import { IconButton } from "@/components/base/IconButton";
import { SegmentedControl } from "@/components/base/SegmentedControl";
import { TextField } from "@/components/base/TextField";
import { TagTreeItem } from "@/components/composite/TagTreeItem";
import { useShellUi } from "@/lib/shell-ui";
import { useTags } from "@/lib/tags-store";
import type { User } from "@/lib/types";
import { cn } from "@/lib/utils";

type SidePanelProps = {
  tagCounts: Record<string, number>;
  user: User;
};

// 피그마 ML-01 side-panel (407:6829). 너비 252
export function SidePanel({ tagCounts, user }: SidePanelProps) {
  const { tags } = useTags();
  const { isSidebarOpen } = useShellUi();
  const [search, setSearch] = useState("");
  const [view, setView] = useState("tag");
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

  // 펼친 태그의 하위만 보이도록 트리를 한 줄 목록으로 편다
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

  return (
    // 접어도 검색어·펼친 태그를 잃지 않게 숨기기만 한다 (피그마 sidebar-collapsed)
    <aside className={cn("flex h-full w-[252px] shrink-0 flex-col", !isSidebarOpen && "hidden")}>
      <div className="flex flex-col gap-12 px-16 py-12">
        <TextField
          variant="search"
          placeholder="검색"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="메모 검색"
        />
        <SegmentedControl
          items={[
            { value: "tag", label: "태그" },
            { value: "memo", label: "메모" },
          ]}
          value={view}
          onValueChange={setView}
          aria-label="사이드 패널 보기"
        />
      </div>

      {/* "메모" 보기의 내용은 아직 피그마에서 확인하지 않아 태그 보기만 그린다 */}
      {view === "tag" && (
        <>
          <div className="flex items-center justify-between px-16">
            <span className="text-label-sm text-text-secondary">전체 태그</span>
            <IconButton icon="plus" size="sm" aria-label="태그 추가" />
          </div>
          <div className="flex flex-col gap-2 overflow-y-auto px-8 py-4">{renderTree(null, 1)}</div>
        </>
      )}

      <div className="flex-1" />
      <Divider />
      <div className="flex items-center gap-12 p-16">
        <Avatar initial={user.name[0]} size="md" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="truncate text-label-md text-text-primary">{user.name}</span>
          <span className="truncate text-label-sm text-text-tertiary">{user.role}</span>
        </div>
        <IconButton icon="settings" size="md" aria-label="설정" />
      </div>
    </aside>
  );
}
