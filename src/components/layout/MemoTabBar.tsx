"use client";

import { Suspense, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { IconButton } from "@/components/base/IconButton";
import { MemoTab } from "@/components/composite/MemoTab";
import { useActiveMemo, type ActiveMemo } from "@/lib/active-memo";
import type { OpenTab } from "@/lib/types";

const NEW_TAB_ID = "new";

// 편집 영역 위 메모 탭 줄 (피그마 ML-01 tabs 407:6853)
export function MemoTabBar({ initialTabs }: { initialTabs: OpenTab[] }) {
  const router = useRouter();
  const { activeMemo } = useActiveMemo();
  const [tabs, setTabs] = useState(initialTabs);

  return (
    <div className="flex items-center gap-4">
      {/* cacheComponents: 현재 경로(active 탭)를 읽는 부분만 Suspense로 감싼다 */}
      <Suspense fallback={<Tabs tabs={tabs} activeMemo={activeMemo} activeMemoId={undefined} />}>
        <CurrentTabs
          tabs={tabs}
          activeMemo={activeMemo}
          onSelect={(memoId) => router.push(memoId === NEW_TAB_ID ? "/memo/new" : `/memos/${memoId}`)}
          onClose={(memoId) => setTabs((prev) => prev.filter((t) => t.memoId !== memoId))}
        />
      </Suspense>
      <IconButton icon="plus" size="sm" aria-label="새 메모 탭" onClick={() => router.push("/memo/new")} />
    </div>
  );
}

type TabsProps = {
  tabs: OpenTab[];
  activeMemo: ActiveMemo | null;
  activeMemoId: string | undefined;
  onSelect?: (memoId: string) => void;
  onClose?: (memoId: string) => void;
};

function CurrentTabs(props: Omit<TabsProps, "activeMemoId">) {
  // /memos/[id]를 보고 있으면 그 메모 탭이 active
  const activeMemoId = usePathname().match(/^\/memos\/([^/]+)/)?.[1];
  return <Tabs {...props} activeMemoId={activeMemoId} />;
}

function Tabs({ tabs, activeMemo, activeMemoId, onSelect, onClose }: TabsProps) {
  // 편집기에 열린 메모가 탭에 없으면(새 메모 등) 맨 앞에 탭을 붙인다 (피그마 ME-01 empty)
  const editingId = activeMemo ? (activeMemo.memoId ?? NEW_TAB_ID) : undefined;
  const allTabs =
    activeMemo && !tabs.some((t) => t.memoId === editingId)
      ? [{ memoId: editingId!, title: activeMemo.title, isUnsaved: false }, ...tabs]
      : tabs;
  const currentId = editingId ?? activeMemoId;

  return allTabs.map((tab) => {
    const isEditing = tab.memoId === editingId;
    return (
      <MemoTab
        key={tab.memoId}
        // 편집 중인 메모는 제목·저장 안 됨 표시를 편집기에서 받는다
        label={isEditing && activeMemo ? activeMemo.title : tab.title}
        state={tab.memoId === currentId ? "active" : "inactive"}
        isUnsaved={isEditing && activeMemo ? activeMemo.isUnsaved : tab.isUnsaved}
        onSelect={() => onSelect?.(tab.memoId)}
        onClose={() => onClose?.(tab.memoId)}
      />
    );
  });
}
