"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { IconButton } from "@/components/base/IconButton";
import type { IconName } from "@/components/icons/Icon";
import { RailItem } from "@/components/composite/RailItem";

const items: { href: string; icon: IconName; label: string }[] = [
  { href: "/memo/new", icon: "memo-new", label: "새 메모" },
  { href: "/memos", icon: "memo-all", label: "모든 메모" },
  { href: "/graph", icon: "graph", label: "그래프" },
  { href: "/ai-records", icon: "ai-record", label: "AI 기록" },
];

// 피그마 ML-01 rail (407:6823). 너비 72
export function Rail() {
  return (
    <nav aria-label="주 메뉴" className="flex h-full w-72 shrink-0 flex-col items-center gap-8 pt-4 pb-12">
      {/* 사이드바 접기는 sidebar-collapsed 상태 화면을 만들 때 연결한다 */}
      <IconButton icon="sidebar" size="lg" aria-label="사이드바 접기" />
      <div className="h-8" />
      {/* cacheComponents: 현재 경로를 읽는 부분만 Suspense로 감싸야 나머지가 미리 렌더링된다 */}
      <Suspense fallback={<RailItems pathname={null} />}>
        <CurrentRailItems />
      </Suspense>
    </nav>
  );
}

function CurrentRailItems() {
  return <RailItems pathname={usePathname()} />;
}

function RailItems({ pathname }: { pathname: string | null }) {
  return items.map((item) => (
    <RailItem
      key={item.href}
      href={item.href}
      icon={item.icon}
      label={item.label}
      state={pathname?.startsWith(item.href) ? "selected" : "default"}
    />
  ));
}
