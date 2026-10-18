// ML-01 모든 메모 · ML-02 모든 메모 카드 뷰 (?view=card)
import { Suspense } from "react";
import { MemoListView, MemoListWithView, type MemoListRow } from "@/features/memos/MemoListView";
import { formatShortDate, getMemos, getTagLabel, getTags } from "@/lib/data/memos";

export default function MemoListPage() {
  const memos = getMemos();
  const tags = getTags();

  const rows: MemoListRow[] = memos.map((memo) => ({
    id: memo.id,
    title: memo.title,
    preview: memo.body,
    date: formatShortDate(memo.updatedAt),
    tags: memo.tagIds.flatMap((tagId) => {
      const tag = tags.find((t) => t.id === tagId);
      return tag ? [{ label: getTagLabel(tag, tags), color: tag.color }] : [];
    }),
    files: memo.attachments.filter((a) => a.type === "file").length,
    images: memo.attachments.filter((a) => a.type === "image").length,
  }));

  return (
    // 보기 방식(?view)을 읽기 전에는 목록 보기로 미리 그려 둔다
    <Suspense fallback={<MemoListView rows={rows} view="list" />}>
      <MemoListWithView rows={rows} />
    </Suspense>
  );
}
