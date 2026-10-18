"use client";

import { useState } from "react";
import { Avatar } from "@/components/base/Avatar";
import { IconButton } from "@/components/base/IconButton";
import { SegmentedControl } from "@/components/base/SegmentedControl";
import { RailItem } from "@/components/composite/RailItem";
import { TagTree } from "@/components/layout/TagTree";
import { useShellUi } from "@/lib/shell-ui";
import type { User } from "@/lib/types";
import { cn } from "@/lib/utils";

// 피그마 LNB/opened (594:71052) 시안. 레일과 사이드 패널을 한 칸(324)에 두고,
// 검색은 위쪽 아이콘으로, 아바타는 레일 아래로 옮겼다. AI 기록은 레일에서 빠졌다
export function Lnb({ tagCounts, user }: { tagCounts: Record<string, number>; user: User }) {
  const { isSidebarOpen, toggleSidebar } = useShellUi();
  const [view, setView] = useState("tag");

  return (
    <nav aria-label="주 메뉴" className={cn("flex h-full shrink-0 flex-col gap-16", isSidebarOpen && "w-[324px]")}>
      <div className="flex h-40 items-center justify-between gap-8 pl-8">
        {/* 피그마도 로고 자리만 잡아 둔 상태 (LogoSymbol) */}
        <span className="flex size-40 items-center justify-center">
          <span aria-hidden className="size-24 rounded-sm border border-border-strong bg-bg-muted" />
        </span>
        <div className="flex items-center">
          {/* 검색 화면 시안이 나오면 연결한다 */}
          <IconButton icon="search" size="lg" aria-label="검색" />
          <IconButton
            icon="sidebar"
            size="lg"
            aria-label={isSidebarOpen ? "사이드바 접기" : "사이드바 펼치기"}
            aria-expanded={isSidebarOpen}
            onClick={toggleSidebar}
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 justify-between gap-16">
        <div className="flex flex-col items-center justify-between pb-16">
          <div className="flex flex-col gap-8">
            {/* 시안대로 새 메모를 선택 상태로 둔다 */}
            <RailItem href="/memo/new" icon="memo-new" label="새 메모" state="selected" />
            <RailItem href="/memos" icon="memo-all" label="모든 메모" />
            <RailItem href="/graph" icon="graph" label="그래프" />
          </div>
          <Avatar type="image" size="md" />
        </div>

        {/* 접어도 펼친 태그를 잃지 않게 숨기기만 한다 */}
        <div className={cn("flex w-[252px] flex-col gap-16", !isSidebarOpen && "hidden")}>
          <SegmentedControl
            items={[
              { value: "tag", label: "태그" },
              { value: "memo", label: "메모" },
            ]}
            value={view}
            onValueChange={setView}
            aria-label="사이드 패널 보기"
          />

          <div className="flex min-h-0 flex-1 flex-col px-8">
            {view === "tag" && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-label-sm text-text-secondary">전체 태그</span>
                  <IconButton icon="plus" size="sm" aria-label="태그 추가" />
                </div>
                <TagTree tagCounts={tagCounts} />
              </>
            )}
          </div>

          <div className="flex items-center gap-12 border-t border-border-subtle px-16 py-12">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="truncate text-label-md text-text-primary">{user.name}</span>
              <span className="truncate text-label-sm text-text-tertiary">{user.role}</span>
            </div>
            <IconButton icon="settings" size="md" aria-label="설정" />
          </div>
        </div>
      </div>
    </nav>
  );
}
