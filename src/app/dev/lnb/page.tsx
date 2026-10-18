// LNB/opened 시안 미리보기 (피그마 594:71051). 앱 틀(AppShell)은 그대로 두고 여기서만 비교한다
import { notFound } from "next/navigation";
import { AiPanel } from "@/components/layout/AiPanel";
import { AppProviders } from "@/components/layout/AppProviders";
import { MemoTabBar } from "@/components/layout/MemoTabBar";
import { MemoEditor } from "@/features/memos/MemoEditor";
import { getCurrentUser, getMemo, getMemos, getOpenTabs, getTagCounts, getTags } from "@/lib/data/memos";
import { Lnb } from "./Lnb";

export default function LnbPreviewPage() {
  const tags = getTags();
  // 시안 편집기에 들어 있는 메모 (기획 경선 정리)
  const memo = getMemo("m1");
  if (!memo) notFound();

  return (
    <AppProviders tags={tags}>
      <div className="flex h-screen gap-16 bg-bg-subtle p-8">
        <Lnb tagCounts={getTagCounts(getMemos(), tags)} user={getCurrentUser()} />

        <div className="flex min-w-0 flex-1 flex-col gap-16">
          <MemoTabBar initialTabs={getOpenTabs()} />
          <main className="flex min-h-0 flex-1 flex-col">
            <MemoEditor initial={{ ...memo, memoId: memo.id }} initialSaveStatus="saved" />
          </main>
        </div>

        <AiPanel />
      </div>
    </AppProviders>
  );
}
