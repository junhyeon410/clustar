// MD-01 메모 상세
import { MemoEditor } from "@/features/memos/MemoEditor";
import { MemoNotFound } from "@/features/memos/MemoNotFound";
import { getMemo, getMemos } from "@/lib/data/memos";

// cacheComponents: 미리 아는 메모 ID를 넘겨 두면 params를 바로 읽을 수 있다 (Next.js dynamic-routes 문서)
export function generateStaticParams() {
  return getMemos().map((memo) => ({ id: memo.id }));
}

export default async function MemoDetailPage({ params }: PageProps<"/memos/[id]">) {
  const { id } = await params;
  const memo = getMemo(id);

  if (!memo) return <MemoNotFound />;

  return (
    <MemoEditor key={memo.id} variant="detail" initial={{ ...memo, memoId: memo.id }} initialSaveStatus="saved" />
  );
}
