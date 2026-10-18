// ME-01 메모 작성
import { Suspense } from "react";
import { MemoEditor } from "@/features/memos/MemoEditor";
import { MemoNewWithState } from "@/features/memos/MemoNewView";
import { newMemo } from "@/features/memos/newMemo";

export default function MemoNewPage() {
  // mock이라 생성일은 고정. 실제 저장을 붙이면 서버에서 정한다
  const now = "2026-10-10T09:44";

  return (
    // 상태(?state)를 읽기 전에는 빈 새 메모로 미리 그려 둔다
    <Suspense fallback={<MemoEditor initial={newMemo(now)} />}>
      <MemoNewWithState now={now} />
    </Suspense>
  );
}
