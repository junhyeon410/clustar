import type { ReactNode } from "react";
import { Toaster } from "@/components/feedback/Toast";
import { ActiveMemoProvider } from "@/lib/active-memo";
import { AiBasketProvider } from "@/lib/ai-basket";
import { MemoDragProvider } from "@/lib/memo-drag";
import { ShellUiProvider } from "@/lib/shell-ui";
import { TagsProvider } from "@/lib/tags-store";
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

// 앱 화면 공통 틀: 레일 + 사이드 패널 + 편집 영역(탭 + 본문) + AI 패널 (피그마 ML-01 기준).
// 본문의 흰 카드는 화면마다 다르게 그린다 (ML-02 카드 보기는 흰 카드 없이 회색 배경)
export function AppShell({ tags, tagCounts, user, initialTabs, children }: AppShellProps) {
  return (
    <TagsProvider initialTags={tags}>
      <AiBasketProvider>
        <ActiveMemoProvider>
          <ShellUiProvider>
            <MemoDragProvider>
              <div className="flex h-screen bg-bg-subtle py-8 pr-8">
                <Rail />
                <SidePanel tagCounts={tagCounts} user={user} />

                <div className="flex min-w-0 flex-1 flex-col gap-8 p-8">
                  <MemoTabBar initialTabs={initialTabs} />
                  <main className="flex min-h-0 flex-1 flex-col">{children}</main>
                </div>

                <AiPanel />
              </div>
            </MemoDragProvider>
          </ShellUiProvider>
        </ActiveMemoProvider>
        <Toaster />
      </AiBasketProvider>
    </TagsProvider>
  );
}
