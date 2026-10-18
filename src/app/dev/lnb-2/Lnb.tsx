"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar } from "@/components/base/Avatar";
import { IconButton } from "@/components/base/IconButton";
import { SegmentedControl } from "@/components/base/SegmentedControl";
import { Icon, type IconName } from "@/components/icons/Icon";
import { TagTree } from "@/components/layout/TagTree";
import { useShellUi } from "@/lib/shell-ui";
import type { User } from "@/lib/types";
import { cn } from "@/lib/utils";

// 피그마 LNB/opened (590:69324 rail) 시안. 레일과 사이드 패널을 한 칸에 두고,
// 위 줄은 로고 + 사이드바 토글, 검색은 레일 첫 항목으로 옮겼다. AI 기록은 레일에서 빠졌다
export function Lnb({ tagCounts, user }: { tagCounts: Record<string, number>; user: User }) {
  const { isSidebarOpen, toggleSidebar } = useShellUi();
  const [view, setView] = useState("tag");

  return (
    <nav aria-label="주 메뉴" className="flex h-full shrink-0 flex-col gap-8">
      <div className="flex items-center justify-between gap-8 py-4 pl-12">
        {/* 피그마도 로고 자리만 잡아 둔 상태 (LogoSymbol) */}
        <span className="flex size-32 items-center justify-center">
          <span aria-hidden className="size-20 rounded-sm border border-border-strong bg-bg-muted" />
        </span>
        <IconButton
          icon="sidebar"
          size="md"
          aria-label={isSidebarOpen ? "사이드바 접기" : "사이드바 펼치기"}
          aria-expanded={isSidebarOpen}
          onClick={toggleSidebar}
        />
      </div>

      <div className="flex min-h-0 flex-1 gap-16">
        <div className="flex flex-col items-center justify-between pb-16">
          <div className="flex flex-col gap-12">
            {/* 검색은 화면 시안이 나오면 연결한다. 선택은 시안대로 전체 메모 */}
            <CompactRailItem href="/dev/lnb-2" icon="search" label="검색" />
            <CompactRailItem href="/memo/new" icon="memo-new" label="새 메모" />
            <CompactRailItem href="/memos" icon="memo-all" label="전체 메모" isSelected />
            <CompactRailItem href="/graph" icon="graph" label="그래프" />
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

// 시안의 rail-item: 56 칸 안에 32 아이콘 칸(아이콘 20) + 라벨. 선택은 아이콘 칸만 bg/selected.
// 기존 RailItem(아이콘 24, 칸 전체 배경)과 모양이 달라 시안 확인용으로 여기에만 둔다
function CompactRailItem({
  href,
  icon,
  label,
  isSelected = false,
}: {
  href: string;
  icon: IconName;
  label: string;
  isSelected?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={isSelected ? "page" : undefined}
      className={cn(
        "group flex size-56 flex-col items-center justify-center gap-2 p-4 text-label-sm",
        isSelected ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
      )}
    >
      <span
        className={cn(
          "flex size-32 items-center justify-center rounded-md",
          isSelected
            ? "bg-bg-selected text-icon-primary"
            : "text-icon-secondary group-hover:bg-bg-hover group-hover:text-icon-primary",
        )}
      >
        <Icon name={icon} size={20} />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}
