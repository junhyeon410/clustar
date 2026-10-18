"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAiBasket } from "@/lib/ai-basket";
import { getMemo, getMemos } from "@/lib/data/memos";
import { MemoEditor } from "./MemoEditor";
import { newMemo } from "./newMemo";

// 피그마 memo-limit 프레임에 담긴 메모 10개 (기획 경선 정리 자신은 빼고)
const LIMIT_SAMPLE_IDS = ["m4", "m3", "m5", "m6", "m7", "m8", "m9", "m10", "m2", "m11"];

// 피그마 상태를 주소로 바로 본다 (플랜 4-1): ?state=default · save-error · memo-limit.
// 없으면 빈 새 메모(empty)
export function MemoNewWithState({ now }: { now: string }) {
  const state = useSearchParams().get("state");
  const basket = useAiBasket();
  const { replaceAll } = basket;
  const sample = getMemo("m1");

  useEffect(() => {
    if (state !== "memo-limit") return;
    const memos = getMemos();
    replaceAll(
      LIMIT_SAMPLE_IDS.flatMap((id) => {
        const memo = memos.find((m) => m.id === id);
        return memo ? [{ id: memo.id, title: memo.title }] : [];
      }),
    );
    // replaceAll은 매 렌더 새로 만들어지지만 상태가 바뀔 때만 다시 담는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  if ((state === "default" || state === "save-error" || state === "memo-limit") && sample) {
    return (
      <MemoEditor
        key={state}
        initial={{ ...sample, memoId: sample.id }}
        initialSaveStatus={state === "save-error" ? "failed" : "saved"}
        failSaves={state === "save-error"}
      />
    );
  }
  return <MemoEditor key="new" initial={newMemo(now)} />;
}
