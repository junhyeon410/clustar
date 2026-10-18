import type { Format } from "@/components/ai/FormatOptionGroup";
import { Button } from "@/components/base/Button";
import { IconButton } from "@/components/base/IconButton";
import { InlineBanner } from "@/components/feedback/InlineBanner";
import { Skeleton } from "@/components/feedback/Skeleton";
import { IconAi } from "@/components/icons/IconAi";

const formatNames: Record<Format, string> = {
  brief: "정리본",
  structure: "구조화",
  summary: "요약본",
};

// 피그마 AiResultCard (399:5202). 헤더에 형식과 사용한 메모 수, 오른쪽에 재생성·복사·저장.
// "사용한 메모"를 눌러 목록을 여는 동작은 펼친 모양이 피그마에 생기면 붙인다
type AiResultCardProps = {
  status?: "loading" | "done" | "failed";
  format: Format;
  usedMemoCount: number;
  result?: { title: string; body: string };
  onRegenerate?: () => void;
  onCopy?: () => void;
  onSave?: () => void;
  onRetry?: () => void;
  className?: string;
};

export function AiResultCard({
  status = "loading",
  format,
  usedMemoCount,
  result,
  onRegenerate,
  onCopy,
  onSave,
  onRetry,
  className,
}: AiResultCardProps) {
  return (
    <section aria-busy={status === "loading" || undefined} className={className}>
      <div className="flex flex-col gap-12 p-16">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <IconAi size={16} className="text-icon-brand" />
            <h3 className="text-label-md text-text-secondary">AI {formatNames[format]}</h3>
            <span className="rounded-sm bg-bg-muted px-6 py-2 text-label-sm text-text-secondary">
              사용한 메모 {usedMemoCount}
            </span>
          </div>
          {status !== "loading" && (
            <div className="flex gap-2">
              <IconButton icon="refresh" size="sm" aria-label="다시 생성" onClick={onRegenerate} />
              {status === "done" && (
                <>
                  <IconButton icon="copy" size="sm" aria-label="복사" onClick={onCopy} />
                  <IconButton icon="save" size="sm" aria-label="AI 기록에 저장" onClick={onSave} />
                </>
              )}
            </div>
          )}
        </div>

        {status === "loading" && (
          <>
            <Skeleton type="text" />
            <p className="flex items-center gap-6 text-label-sm text-text-tertiary">
              <IconAi size={16} className="text-icon-secondary" />
              메모 {usedMemoCount}개를 읽고 정리하는 중…
            </p>
          </>
        )}

        {status === "done" && result && (
          <div className="text-text-primary">
            <p className="text-title-sm">{result.title}</p>
            <p className="whitespace-pre-line text-body-md">{result.body}</p>
          </div>
        )}

        {status === "failed" && (
          <>
            <InlineBanner type="error">
              결과를 만들지 못했어요. 담은 메모와 형식은 그대로 두었으니 다시 시도해 주세요.
            </InlineBanner>
            <div>
              <Button label="다시 시도" variant="secondary" icon="refresh" onClick={onRetry} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
