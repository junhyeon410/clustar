"use client";

import { Suspense, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useDroppable } from "@dnd-kit/core";
import { AiDropZone } from "@/components/ai/AiDropZone";
import type { Format } from "@/components/ai/FormatOptionGroup";
import { MAX_MEMOS, PromptInput } from "@/components/ai/PromptInput";
import { IconButton } from "@/components/base/IconButton";
import { useAiBasket } from "@/lib/ai-basket";
import { AI_PANEL_DROP_ID, useMemoDrag } from "@/lib/memo-drag";

// 피그마 ML-01 ai-panel (407:6884). 너비 400. 생성은 AI 흐름을 붙일 때 연결한다
export function AiPanel() {
  const basket = useAiBasket();
  const drag = useMemoDrag();
  const { setNodeRef, isOver } = useDroppable({ id: AI_PANEL_DROP_ID });
  const [prompt, setPrompt] = useState("");
  const [format, setFormat] = useState<Format>("brief");

  // 카드를 끄는 동안 본문을 드롭 영역으로 덮는다 (피그마 drag-start ~ drag-full)
  const dropState = !drag.active
    ? null
    : basket.has(drag.active.id)
      ? "duplicate"
      : basket.isFull
        ? "full"
        : isOver
          ? "over"
          : "ready";

  return (
    <aside className="flex h-full w-[400px] shrink-0 flex-col overflow-hidden rounded-lg bg-bg-canvas">
      <div className="flex items-center gap-4 px-20 py-12">
        <h2 className="flex-1 text-title-sm text-text-primary">AI 채팅</h2>
        <IconButton icon="plus" size="sm" aria-label="새 채팅" />
        <IconButton icon="minus" size="sm" aria-label="AI 패널 접기" />
      </div>
      <div ref={setNodeRef} className="flex min-h-0 flex-1 flex-col gap-20 overflow-y-auto px-20 py-8">
        {dropState ? (
          <AiDropZone state={dropState} count={basket.memos.length} max={MAX_MEMOS} className="flex-1" />
        ) : (
          // 메모를 담기 시작하면 안내는 사라진다 (피그마 select-mode)
          basket.memos.length === 0 && (
            <div className="flex flex-col gap-4">
              <p className="text-label-md text-text-primary">메모를 골라 AI로 정리해 보세요</p>
              <Suspense fallback={<HintText isCardView={false} />}>
                <CurrentHintText />
              </Suspense>
            </div>
          )
        )}
      </div>
      <div className="p-20">
        <PromptInput
          memos={basket.memos}
          value={prompt}
          onValueChange={setPrompt}
          format={format}
          onFormatChange={setFormat}
          onRemoveMemo={basket.remove}
        />
      </div>
    </aside>
  );
}

// cacheComponents: 현재 경로를 읽는 부분만 Suspense로 감싼다
function CurrentHintText() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return <HintText isCardView={pathname === "/memos" && searchParams.get("view") === "card"} />;
}

// 카드 보기에서는 끌어다 놓기도 안내한다 (피그마 ML-02)
function HintText({ isCardView }: { isCardView: boolean }) {
  return (
    <p className="text-label-sm text-text-secondary">
      {isCardView
        ? "카드를 끌어다 놓거나, 선택을 누르고 메모를 고르면 아래 입력창에 담겨요. 최대 10개까지 담을 수 있어요."
        : "목록에서 선택을 누르고 메모를 고르면 아래 입력창에 담겨요. 최대 10개까지 담을 수 있어요."}
    </p>
  );
}
