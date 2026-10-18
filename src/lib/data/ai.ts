import type { Format } from "@/components/ai/FormatOptionGroup";
import { getMemos } from "@/lib/data/memos";

// AI 생성 mock. 실제 API를 붙일 때 이 파일만 바꾼다 (플랜 4-3)
// 1.5초 뒤 담은 메모 내용으로 만든 결과를 돌려준다. shouldFail이면 실패한다 (?state=error)

const DELAY_MS = 1500;

export async function generateAiResult({
  memoIds,
  prompt,
  format,
  shouldFail = false,
  signal,
}: {
  memoIds: string[];
  prompt: string;
  format: Format;
  shouldFail?: boolean;
  signal?: AbortSignal;
}): Promise<{ title: string; body: string }> {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, DELAY_MS);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("멈춤", "AbortError"));
    });
  });
  if (shouldFail) throw new Error("AI 생성 실패 (mock)");

  const memos = getMemos().filter((memo) => memoIds.includes(memo.id));
  const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

  if (format === "structure") {
    return {
      title: prompt.trim() || "새 문서 구조 제안",
      body: memos.map((memo, i) => `${i + 1}. ${memo.title}\n   ${firstSentence(memo.body)}`).join("\n"),
    };
  }
  if (format === "summary") {
    return {
      title: `${memos[0]?.title ?? "메모"}${memos.length > 1 ? ` 외 ${memos.length - 1}개` : ""} 요약본`,
      body: memos.map((memo) => memo.body).join(" "),
    };
  }
  return {
    title: prompt.trim() || `메모 ${memos.length}개 정리본`,
    body: memos.map((memo) => `· ${memo.title}: ${firstSentence(memo.body)}`).join("\n"),
  };
}
