"use client";

import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/feedback/EmptyState";

// MD-01 not-found: 없는 메모는 목록으로 돌려보낸다 (피그마 EmptyState 설명)
export function MemoNotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-bg-canvas">
      <EmptyState type="not-found" onAction={() => router.push("/memos")} />
    </div>
  );
}
