"use client";

import type { ComponentProps } from "react";
import { useDraggable } from "@dnd-kit/core";
import { MemoCard } from "@/components/composite/MemoCard";
import type { DraggedMemo } from "@/lib/memo-drag";

// 카드 보기에서 AI 패널로 끌 수 있는 카드. 끄는 동안 원래 자리는 placeholder로 남는다.
// 키보드로 담기는 선택 모드가 맡는다 (Enter·Space는 카드 열기와 겹쳐서 키보드 드래그를 켜지 않았다)
type DraggableMemoCardProps = ComponentProps<typeof MemoCard> & {
  memo: DraggedMemo;
  isDragDisabled?: boolean;
};

export function DraggableMemoCard({ memo, isDragDisabled = false, state, ...props }: DraggableMemoCardProps) {
  const { setNodeRef, listeners, isDragging } = useDraggable({
    id: memo.id,
    data: { memo },
    disabled: isDragDisabled,
  });

  return (
    <div ref={setNodeRef} {...listeners} className="touch-none">
      <MemoCard {...props} state={isDragging ? "placeholder" : state} />
    </div>
  );
}
