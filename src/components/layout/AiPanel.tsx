"use client";

import { useState } from "react";
import type { Format } from "@/components/ai/FormatOptionGroup";
import { PromptInput } from "@/components/ai/PromptInput";
import { IconButton } from "@/components/base/IconButton";

// 피그마 ML-01 ai-panel (407:6884). 너비 400.
// 담기·생성은 AI 흐름을 붙일 때 연결한다. 지금은 메모 0개 상태(empty)만
export function AiPanel() {
  const [prompt, setPrompt] = useState("");
  const [format, setFormat] = useState<Format>("brief");

  return (
    <aside className="flex h-full w-[400px] shrink-0 flex-col overflow-hidden rounded-lg bg-bg-canvas">
      <div className="flex items-center gap-4 px-20 py-12">
        <h2 className="flex-1 text-title-sm text-text-primary">AI 채팅</h2>
        <IconButton icon="plus" size="sm" aria-label="새 채팅" />
        <IconButton icon="minus" size="sm" aria-label="AI 패널 접기" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-20 overflow-y-auto px-20 py-8">
        <div className="flex flex-col gap-4">
          <p className="text-label-md text-text-primary">메모를 골라 AI로 정리해 보세요</p>
          <p className="text-label-sm text-text-secondary">
            목록에서 선택을 누르고 메모를 고르면 아래 입력창에 담겨요. 최대 10개까지 담을 수
            있어요.
          </p>
        </div>
      </div>
      <div className="p-20">
        <PromptInput
          memos={[]}
          value={prompt}
          onValueChange={setPrompt}
          format={format}
          onFormatChange={setFormat}
        />
      </div>
    </aside>
  );
}
