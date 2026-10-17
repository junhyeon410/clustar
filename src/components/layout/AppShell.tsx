import type { ReactNode } from "react";
import type { OpenTab, Tag, User } from "@/lib/types";
import { AiPanel } from "./AiPanel";
import { MemoTabBar } from "./MemoTabBar";
import { Rail } from "./Rail";
import { SidePanel } from "./SidePanel";

type AppShellProps = {
  tags: Tag[];
  tagCounts: Record<string, number>;
  user: User;
  initialTabs: OpenTab[];
  children: ReactNode;
};

// 앱 화면 공통 틀: 레일 + 사이드 패널 + 편집 영역(탭 + 본문 카드) + AI 패널 (피그마 ML-01 기준)
export function AppShell({ tags, tagCounts, user, initialTabs, children }: AppShellProps) {
  return (
    <div className="flex h-screen bg-bg-subtle py-8 pr-8">
      <Rail />
      <SidePanel tags={tags} tagCounts={tagCounts} user={user} />

      <div className="flex min-w-0 flex-1 flex-col gap-8 p-8">
        <MemoTabBar initialTabs={initialTabs} />
        <main className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-bg-canvas">
          {children}
        </main>
      </div>

      <AiPanel />
    </div>
  );
}
