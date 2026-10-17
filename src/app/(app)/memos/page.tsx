// ML-01 모든 메모
import { MemoListView, type MemoListRow } from "@/features/memos/MemoListView";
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
    hasThumbnail: memo.hasImage,
  }));

  return <MemoListView rows={rows} />;
}
