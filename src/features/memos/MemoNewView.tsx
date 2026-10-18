"use client";

import { useSearchParams } from "next/navigation";
import { getMemo } from "@/lib/data/memos";
import { MemoEditor } from "./MemoEditor";
import { newMemo } from "./newMemo";

// 피그마 상태를 주소로 바로 본다 (플랜 4-1): ?state=default · save-error. 없으면 빈 새 메모(empty)
export function MemoNewWithState({ now }: { now: string }) {
  const state = useSearchParams().get("state");
  const sample = getMemo("m1");

  if ((state === "default" || state === "save-error") && sample) {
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
