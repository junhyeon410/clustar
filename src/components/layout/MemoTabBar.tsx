"use client";

import { Suspense, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { IconButton } from "@/components/base/IconButton";
import { MemoTab } from "@/components/composite/MemoTab";
import type { OpenTab } from "@/lib/types";

// 편집 영역 위 메모 탭 줄 (피그마 ML-01 tabs 407:6853)
export function MemoTabBar({ initialTabs }: { initialTabs: OpenTab[] }) {
  const router = useRouter();
  const [tabs, setTabs] = useState(initialTabs);

  return (
    <div className="flex items-center gap-4">
      {/* cacheComponents: 현재 경로(active 탭)를 읽는 부분만 Suspense로 감싼다 */}
      <Suspense fallback={<Tabs tabs={tabs} activeMemoId={undefined} />}>
        <CurrentTabs
          tabs={tabs}
          onSelect={(memoId) => router.push(`/memos/${memoId}`)}
          onClose={(memoId) => setTabs((prev) => prev.filter((t) => t.memoId !== memoId))}
        />
      </Suspense>
      <IconButton icon="plus" size="sm" aria-label="새 메모 탭" onClick={() => router.push("/memo/new")} />
    </div>
  );
}

type TabsProps = {
  tabs: OpenTab[];
  activeMemoId: string | undefined;
  onSelect?: (memoId: string) => void;
  onClose?: (memoId: string) => void;
};

function CurrentTabs(props: Omit<TabsProps, "activeMemoId">) {
  // /memos/[id]를 보고 있으면 그 메모 탭이 active
  const activeMemoId = usePathname().match(/^\/memos\/([^/]+)/)?.[1];
  return <Tabs {...props} activeMemoId={activeMemoId} />;
}

function Tabs({ tabs, activeMemoId, onSelect, onClose }: TabsProps) {
  return tabs.map((tab) => (
    <MemoTab
      key={tab.memoId}
      label={tab.title}
      state={tab.memoId === activeMemoId ? "active" : "inactive"}
      isUnsaved={tab.isUnsaved}
      onSelect={() => onSelect?.(tab.memoId)}
      onClose={() => onClose?.(tab.memoId)}
    />
  ));
}
