"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/base/Button";
import { IconButton } from "@/components/base/IconButton";
import type { TagColor } from "@/components/base/TagChip";
import { MemoListItem } from "@/components/composite/MemoListItem";

export type MemoListRow = {
  id: string;
  title: string;
  preview: string;
  date: string;
  tags: { label: string; color: TagColor }[];
  hasThumbnail: boolean;
};

// ML-01 본문 카드 (피그마 memo-list 407:7125)
export function MemoListView({ rows }: { rows: MemoListRow[] }) {
  const router = useRouter();

  return (
    <>
      <header className="flex items-center gap-8 px-24 py-20">
        <div className="flex min-w-0 flex-1 items-baseline gap-8">
          <h1 className="text-title-md text-text-primary">전체 메모</h1>
          <span className="text-label-md text-text-tertiary">{rows.length}개</span>
        </div>
        <div className="flex items-center gap-8">
          {/* 카드 보기(ML-02)·선택 모드·필터는 해당 상태 화면을 만들 때 연결한다 */}
          <div role="group" aria-label="보기 방식" className="flex gap-2 rounded-md bg-bg-muted p-2">
            <IconButton icon="format-summary" size="sm" state="selected" aria-label="목록으로 보기" />
            <IconButton icon="memo-all" size="sm" aria-label="카드로 보기" />
          </div>
          <Button label="선택" variant="secondary" icon="check" />
          <Button label="필터" variant="secondary" icon="filter" />
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-12 py-4">
        {rows.map((row) => (
          <MemoListItem
            key={row.id}
            title={row.title}
            preview={row.preview}
            date={row.date}
            tags={row.tags}
            hasThumbnail={row.hasThumbnail}
            onClick={() => router.push(`/memos/${row.id}`)}
          />
        ))}
      </div>
    </>
  );
}
