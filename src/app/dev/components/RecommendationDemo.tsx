"use client";

import { useState } from "react";
import { AiRecommendationSection } from "@/components/ai/AiRecommendationSection";

const sample = [
  { id: "a", title: "기획 경선 회고", meta: "개발 · 10월 2일" },
  { id: "b", title: "6차 세미나 질문 정리", meta: "리서치 · 9월 28일" },
  { id: "c", title: "경쟁 서비스 분석", meta: "디자인 · 9월 20일" },
];

// 카탈로그용. 펼침·접힘과 담기·담음을 눌러 확인
export function RecommendationDemo({
  content,
  defaultExpanded = true,
}: {
  content: "has" | "limit" | "loading" | "none";
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [added, setAdded] = useState<string[]>(["a"]);

  return (
    <AiRecommendationSection
      isExpanded={isExpanded}
      onExpandedChange={setIsExpanded}
      content={content}
      items={sample.map((item) => ({ ...item, isAdded: added.includes(item.id) }))}
      onToggleItem={(id) =>
        setAdded((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
      }
    />
  );
}
