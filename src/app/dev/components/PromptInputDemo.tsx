"use client";

import { useState } from "react";
import type { Format } from "@/components/ai/FormatOptionGroup";
import { PromptInput } from "@/components/ai/PromptInput";

const sampleTitles = [
  "6차 세미나",
  "기획 경선 회고",
  "사용자 인터뷰 3차 정리",
  "경쟁 서비스 분석",
  "리서치 플랜",
  "온보딩 아이디어",
  "태그 구조 메모",
  "회의록 10/02",
  "회의록 10/06",
  "회고",
];

// 카탈로그용. 칩 수·입력값·생성 중을 바꿔 가며 피그마 state 6개를 확인
export function PromptInputDemo({
  memoCount,
  initialValue = "",
  state = "default",
}: {
  memoCount: number;
  initialValue?: string;
  state?: "default" | "generating";
}) {
  const [memos, setMemos] = useState(
    sampleTitles.slice(0, memoCount).map((title, i) => ({ id: String(i), title })),
  );
  const [value, setValue] = useState(initialValue);
  const [format, setFormat] = useState<Format>("brief");

  return (
    <PromptInput
      memos={memos}
      value={value}
      onValueChange={setValue}
      format={format}
      onFormatChange={setFormat}
      state={state}
      onRemoveMemo={(id) => setMemos((prev) => prev.filter((memo) => memo.id !== id))}
      className="w-[360px]"
    />
  );
}
