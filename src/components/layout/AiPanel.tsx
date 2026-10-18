"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useDroppable } from "@dnd-kit/core";
import { AiDropZone } from "@/components/ai/AiDropZone";
import { AiRecommendationSection } from "@/components/ai/AiRecommendationSection";
import { AiResultCard } from "@/components/ai/AiResultCard";
import type { Format } from "@/components/ai/FormatOptionGroup";
import { MAX_MEMOS, PromptInput } from "@/components/ai/PromptInput";
import { IconButton } from "@/components/base/IconButton";
import { InlineBanner } from "@/components/feedback/InlineBanner";
import { Modal } from "@/components/feedback/Modal";
import { showToast } from "@/components/feedback/Toast";
import { useActiveMemo } from "@/lib/active-memo";
import { useAiBasket } from "@/lib/ai-basket";
import { generateAiResult } from "@/lib/data/ai";
import { getRecommendations } from "@/lib/data/memos";
import { AI_PANEL_DROP_ID, useMemoDrag } from "@/lib/memo-drag";
import { useShellUi } from "@/lib/shell-ui";
import { cn } from "@/lib/utils";

type Run = {
  status: "loading" | "done" | "failed";
  format: Format;
  usedMemoCount: number;
  result?: { title: string; body: string };
};

// 피그마 ML-01 ai-panel (407:6884) + ME-01 AI 결과(loading·default·error). 너비 400
export function AiPanel() {
  const basket = useAiBasket();
  const drag = useMemoDrag();
  const { activeMemo } = useActiveMemo();
  const [isRecommendationExpanded, setIsRecommendationExpanded] = useState(true);
  const { isAiPanelOpen, setIsAiPanelOpen } = useShellUi();
  // 저장하지 않은 AI 결과를 버리기 전에 묻는다 (피그마 ME-01 leave-confirm, AI-02)
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);
  const { setNodeRef, isOver } = useDroppable({ id: AI_PANEL_DROP_ID });
  const [prompt, setPrompt] = useState("");
  const [format, setFormat] = useState<Format>("brief");
  const [run, setRun] = useState<Run | null>(null);
  // 재생성은 결과를 덮어써서 첫 번째 누름에는 안내만 띄운다 (피그마 AiResultCard 설명)
  const [isRegenerateArmed, setIsRegenerateArmed] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const previousRunRef = useRef<Run | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function generate() {
    if (basket.memos.length === 0 || !prompt.trim()) return;
    setIsRegenerateArmed(false);
    // 멈추면 생성 전 결과로 돌아간다
    previousRunRef.current = run?.status === "done" ? run : null;
    const controller = new AbortController();
    abortRef.current = controller;
    const base = { format, usedMemoCount: basket.memos.length };
    setRun({ ...base, status: "loading" });
    try {
      const result = await generateAiResult({
        memoIds: basket.memos.map((memo) => memo.id),
        prompt,
        format,
        // 개발 중 실패 화면 확인용: 주소 끝에 ?state=error
        shouldFail: new URLSearchParams(window.location.search).get("state") === "error",
        signal: controller.signal,
      });
      setRun({ ...base, status: "done", result });
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error(error);
      // 실패해도 담은 메모와 프롬프트는 그대로 둔다
      setRun({ ...base, status: "failed" });
    }
  }

  // 새 채팅: 결과·프롬프트를 비운다. 담은 메모는 남긴다
  function startNewChat() {
    abortRef.current?.abort();
    setRun(null);
    setPrompt("");
    setIsRegenerateArmed(false);
  }

  function stop() {
    abortRef.current?.abort();
    setRun(previousRunRef.current);
  }

  function regenerate() {
    if (run?.status === "done" && !isRegenerateArmed) {
      setIsRegenerateArmed(true);
      return;
    }
    generate();
  }

  async function copy() {
    if (!run?.result) return;
    try {
      await navigator.clipboard.writeText(`${run.result.title}\n${run.result.body}`);
      showToast({ type: "success", label: "결과를 클립보드에 복사했어요" });
    } catch {
      // 브라우저가 클립보드 접근을 막은 경우. 문구는 피그마에 없어 Toast error 형식에 맞췄다
      showToast({ type: "error", label: "복사하지 못했어요" });
    }
  }

  // 편집 중인 메모와 이어지는 메모 (AI-15). 메모를 편집할 때만 보인다
  const recommendations = activeMemo ? getRecommendations(activeMemo.memoId, activeMemo.tagIds) : [];
  const recommendationContent =
    recommendations.length === 0
      ? "none"
      : basket.isFull && recommendations.some((r) => !basket.has(r.id))
        ? "limit"
        : "has";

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
    // 접어도 프롬프트·결과를 잃지 않게 숨기기만 한다 (피그마 ai-panel-collapsed)
    <aside
      className={cn(
        "flex h-full w-[400px] shrink-0 flex-col overflow-hidden rounded-lg bg-bg-canvas",
        !isAiPanelOpen && "hidden",
      )}
    >
      <div className="flex items-center gap-4 px-20 py-12">
        <h2 className="flex-1 text-title-sm text-text-primary">AI 채팅</h2>
        <IconButton
          icon="plus"
          size="sm"
          aria-label="새 채팅"
          onClick={() => (run?.status === "done" ? setIsLeaveConfirmOpen(true) : startNewChat())}
        />
        <IconButton icon="minus" size="sm" aria-label="AI 패널 접기" onClick={() => setIsAiPanelOpen(false)} />
      </div>
      <div ref={setNodeRef} className="flex min-h-0 flex-1 flex-col gap-20 overflow-y-auto px-20 py-8">
        {activeMemo && !dropState && (
          <AiRecommendationSection
            isExpanded={isRecommendationExpanded}
            onExpandedChange={setIsRecommendationExpanded}
            content={recommendationContent}
            items={recommendations.map((r) => ({ ...r, isAdded: basket.has(r.id) }))}
            onToggleItem={(id) => {
              const item = recommendations.find((r) => r.id === id);
              if (item) basket.toggle({ id: item.id, title: item.title });
            }}
          />
        )}
        {dropState ? (
          <AiDropZone state={dropState} count={basket.memos.length} max={MAX_MEMOS} className="flex-1" />
        ) : run ? (
          <div className="flex flex-col gap-8">
            {isRegenerateArmed && (
              <InlineBanner type="info" isClosable onClose={() => setIsRegenerateArmed(false)}>
                재생성하면 지금 결과는 사라져요. 필요하면 먼저 저장해 주세요.
              </InlineBanner>
            )}
            <AiResultCard
              status={run.status}
              format={run.format}
              usedMemoCount={run.usedMemoCount}
              result={run.result}
              onRegenerate={regenerate}
              onRetry={generate}
              onCopy={copy}
              // 저장(AI-02)은 AI 기록 화면(AR-01)을 만들 때 연결한다
              onSave={undefined}
            />
          </div>
        ) : (
          // 메모를 담기 시작하면 안내는 사라진다 (피그마 select-mode)
          basket.memos.length === 0 &&
          !activeMemo && (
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
          state={run?.status === "loading" ? "generating" : "default"}
          onSend={generate}
          onStop={stop}
          onRemoveMemo={basket.remove}
        />
      </div>
      <Modal
        open={isLeaveConfirmOpen}
        onOpenChange={setIsLeaveConfirmOpen}
        title="저장하지 않은 AI 결과가 있어요"
        description="지금 나가면 이 결과는 사라져요. 저장해 두면 AI 기록에서 다시 볼 수 있어요."
        hasClose
        cancelLabel="저장 안 하고 나가기"
        confirmLabel="저장하고 나가기"
        onCancel={startNewChat}
        // 저장(AI-02)은 AI 기록 화면을 만들 때 연결한다. 지금은 나가기만
        onConfirm={startNewChat}
      />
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
