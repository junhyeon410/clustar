"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { FormatOptionGroup, type Format } from "@/components/ai/FormatOptionGroup";
import { MemoChip } from "@/components/ai/MemoChip";
import { IconSend } from "@/components/icons/IconSend";
import { IconWarning } from "@/components/icons/IconWarning";
import { cn } from "@/lib/utils";

export const MAX_MEMOS = 10;

// 피그마 PromptInput (401:5436). 피그마 state 중 empty·no-memo·ready·overflow·limit는
// 담은 메모와 입력값으로 정해지고, 밖에서 정하는 건 generating(생성 중)뿐이다
type PromptInputProps = {
  memos: { id: string; title: string }[];
  value: string;
  onValueChange: (value: string) => void;
  format: Format;
  onFormatChange: (format: Format) => void;
  state?: "default" | "generating";
  onSend?: () => void;
  onStop?: () => void;
  onRemoveMemo?: (id: string) => void;
  className?: string;
};

export function PromptInput({
  memos,
  value,
  onValueChange,
  format,
  onFormatChange,
  state = "default",
  onSend,
  onStop,
  onRemoveMemo,
  className,
}: PromptInputProps) {
  const isGenerating = state === "generating";
  const isLimit = memos.length >= MAX_MEMOS;
  // 메모 0개나 프롬프트 빈칸이면 전송 비활성
  const canSend = memos.length > 0 && value.trim().length > 0 && !isGenerating;

  // 칩이 넘치면 오른쪽 페이드
  const chipsRef = useRef<HTMLDivElement>(null);
  const [isOverflow, setIsOverflow] = useState(false);
  useLayoutEffect(() => {
    const el = chipsRef.current;
    if (!el) return;
    const update = () => setIsOverflow(el.scrollWidth > el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [memos.length]);

  return (
    <div
      className={cn(
        "flex flex-col gap-12 rounded-lg border border-border-default bg-bg-canvas p-12 focus-within:border-[1.5px] focus-within:border-border-focus",
        className,
      )}
    >
      <div className="flex items-center gap-8">
        <div className="relative min-w-0 flex-1">
          <div
            ref={chipsRef}
            className="flex h-28 items-center gap-6 overflow-x-auto [scrollbar-width:none]"
          >
            {memos.length > 0 ? (
              memos.map((memo) => (
                <MemoChip
                  key={memo.id}
                  label={memo.title}
                  isRemovable={!isGenerating}
                  onRemove={() => onRemoveMemo?.(memo.id)}
                />
              ))
            ) : value.trim() ? (
              <span className="text-label-sm text-text-secondary">
                목록이나 AI 추천에서 메모를 담아 주세요
              </span>
            ) : (
              <span className="text-label-sm text-text-tertiary">담은 메모가 여기에 보여요</span>
            )}
          </div>
          {isOverflow && (
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-linear-to-r from-transparent to-bg-canvas" />
          )}
        </div>
        <span
          className={cn(
            "shrink-0 text-label-sm",
            isLimit ? "text-text-warning" : "text-text-tertiary",
          )}
        >
          {memos.length} / {MAX_MEMOS}
        </span>
      </div>

      {isLimit && (
        <p className="flex items-center gap-6 text-label-sm text-text-warning">
          <IconWarning size={16} className="text-icon-warning" />
          메모는 10개까지 담을 수 있어요. 더 담으려면 하나를 빼 주세요.
        </p>
      )}

      <textarea
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        disabled={isGenerating}
        placeholder="원하는 결과를 적어 주세요"
        aria-label="원하는 결과"
        className="field-sizing-content min-h-58 resize-none bg-transparent text-body-md text-text-primary outline-none placeholder:text-text-tertiary disabled:text-text-disabled"
      />

      <div className="flex items-center justify-between">
        <FormatOptionGroup value={format} onValueChange={onFormatChange} disabled={isGenerating} />
        {isGenerating ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="생성 멈추기"
            className="flex size-32 items-center justify-center rounded-md bg-bg-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
          >
            {/* 피그마는 라운드 2. 토큰에 2가 없어 sm(4)으로 맞췄다 */}
            <span className="size-10 rounded-sm bg-icon-inverse" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onSend}
            disabled={!canSend}
            aria-label="보내기"
            className="flex size-32 items-center justify-center rounded-md bg-bg-brand text-text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:bg-bg-muted disabled:text-icon-disabled"
          >
            <IconSend size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
