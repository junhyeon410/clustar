"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MAX_MEMOS } from "@/components/ai/PromptInput";
import { Button } from "@/components/base/Button";
import { IconButton } from "@/components/base/IconButton";
import type { TagColor } from "@/components/base/TagChip";
import { DraggableMemoCard } from "./DraggableMemoCard";
import { MemoListItem } from "@/components/composite/MemoListItem";
import { useAiBasket } from "@/lib/ai-basket";
import { cn } from "@/lib/utils";

export type MemoListRow = {
  id: string;
  title: string;
  preview: string;
  date: string;
  tags: { label: string; color: TagColor }[];
  files: number;
  images: number;
};

type View = "list" | "card";

// ?view=card를 읽는 부분. cacheComponents라 page에서 Suspense로 감싼다
export function MemoListWithView({ rows }: { rows: MemoListRow[] }) {
  const view: View = useSearchParams().get("view") === "card" ? "card" : "list";
  return <MemoListView rows={rows} view={view} />;
}

// ML-01 목록 보기 · ML-02 카드 보기 (피그마 memo-list 407:7125, 410:7968)
export function MemoListView({ rows, view }: { rows: MemoListRow[]; view: View }) {
  const router = useRouter();
  const basket = useAiBasket();
  const [isSelectMode, setIsSelectMode] = useState(false);
  const isCard = view === "card";

  function itemState(id: string) {
    if (!isSelectMode) return "default";
    if (basket.has(id)) return "selected";
    // 10개가 차면 더 담을 수 없다
    return basket.isFull ? "disabled" : "default";
  }

  function handleClick(row: MemoListRow) {
    if (isSelectMode) basket.toggle({ id: row.id, title: row.title });
    else router.push(`/memos/${row.id}`);
  }

  return (
    // 목록 보기는 흰 카드 안, 카드 보기는 회색 배경 위에 바로 놓는다
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col",
        isCard ? "pt-4" : "overflow-hidden rounded-lg bg-bg-canvas",
      )}
    >
      <header className={cn("flex items-center gap-8 py-20", isCard ? "pl-4" : "px-24")}>
        <div className="flex min-w-0 flex-1 items-baseline gap-8">
          {isSelectMode ? (
            <>
              <h1 className="text-title-md text-text-primary">{basket.memos.length}개 담음</h1>
              <span className="text-label-md text-text-tertiary">최대 {MAX_MEMOS}개</span>
            </>
          ) : (
            <>
              <h1 className="text-title-md text-text-primary">전체 메모</h1>
              <span className="text-label-md text-text-tertiary">{rows.length}개</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-8">
          {isSelectMode ? (
            <Button
              label="선택 끝내기"
              variant="secondary"
              hasIcon={false}
              onClick={() => setIsSelectMode(false)}
            />
          ) : (
            <>
              <div role="group" aria-label="보기 방식" className="flex gap-2 rounded-md bg-bg-muted p-2">
                <IconButton
                  icon="format-summary"
                  size="sm"
                  state={isCard ? "default" : "selected"}
                  aria-label="목록으로 보기"
                  onClick={() => router.replace("/memos")}
                />
                <IconButton
                  icon="memo-all"
                  size="sm"
                  state={isCard ? "selected" : "default"}
                  aria-label="카드로 보기"
                  onClick={() => router.replace("/memos?view=card")}
                />
              </div>
              <Button
                label="선택"
                variant="secondary"
                icon="check"
                onClick={() => setIsSelectMode(true)}
              />
              {/* 필터는 filter-modal 화면을 만들 때 연결한다 */}
              <Button label="필터" variant="secondary" icon="filter" />
            </>
          )}
        </div>
      </header>

      {isCard ? (
        <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-12 overflow-y-auto pt-4">
          {rows.map((row) => (
            <DraggableMemoCard
              key={row.id}
              memo={row}
              // 선택 모드에서는 끌지 않고 체크로 담는다
              isDragDisabled={isSelectMode}
              title={row.title}
              preview={row.preview}
              date={row.date}
              tags={row.tags}
              files={row.files}
              images={row.images}
              isSelectMode={isSelectMode}
              state={itemState(row.id)}
              onClick={() => handleClick(row)}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-12 py-4">
          {rows.map((row) => (
            <MemoListItem
              key={row.id}
              title={row.title}
              preview={row.preview}
              date={row.date}
              tags={row.tags}
              hasThumbnail={row.images > 0}
              isSelectMode={isSelectMode}
              state={itemState(row.id)}
              onClick={() => handleClick(row)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
