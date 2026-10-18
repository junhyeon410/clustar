"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import type { TagColor } from "@/components/base/TagChip";
import { MemoCard } from "@/components/composite/MemoCard";
import { showToast } from "@/components/feedback/Toast";
import { useAiBasket } from "@/lib/ai-basket";

// 카드 보기(ML-02)에서 카드를 AI 패널로 끌어다 담기 (피그마 drag-start ~ drop-done)
export const AI_PANEL_DROP_ID = "ai-panel";

export type DraggedMemo = {
  id: string;
  title: string;
  preview: string;
  date: string;
  tags: { label: string; color: TagColor }[];
  files: number;
  images: number;
};

type MemoDrag = {
  active: DraggedMemo | null;
};

const MemoDragContext = createContext<MemoDrag>({ active: null });

export function MemoDragProvider({ children }: { children: ReactNode }) {
  const basket = useAiBasket();
  const [active, setActive] = useState<DraggedMemo | null>(null);
  // 조금 움직여야 드래그가 시작되게 해서, 카드를 그냥 누르면 원래대로 상세로 간다
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  function handleDragStart(event: DragStartEvent) {
    setActive((event.active.data.current?.memo as DraggedMemo) ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    const memo = active;
    setActive(null);
    if (!memo || event.over?.id !== AI_PANEL_DROP_ID) return;
    // 이미 담은 메모나 10개가 찬 상태에서는 놓아도 담기지 않는다 (피그마 drag-duplicate, drag-full)
    if (basket.has(memo.id) || basket.isFull) return;
    basket.toggle({ id: memo.id, title: memo.title });
    showToast({ type: "success", label: "AI 채팅에 담았어요" });
  }

  return (
    <MemoDragContext.Provider value={{ active }}>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActive(null)}
      >
        {children}
        {/* 끌고 있는 카드. 피그마 drag-ghost처럼 약 3° 기울인다 */}
        <DragOverlay dropAnimation={null}>
          {active && (
            <MemoCard
              title={active.title}
              preview={active.preview}
              date={active.date}
              tags={active.tags}
              files={active.files}
              images={active.images}
              state="dragging"
              className="rotate-3"
            />
          )}
        </DragOverlay>
      </DndContext>
    </MemoDragContext.Provider>
  );
}

export function useMemoDrag() {
  return useContext(MemoDragContext);
}
