import { IconCheck } from "@/components/icons/IconCheck";
import { IconError } from "@/components/icons/IconError";
import { Spinner } from "@/components/icons/Spinner";

// 피그마 SaveStatus (388:4852). 자동 저장 상태(IN-03). saving → saved는 짧게,
// failed는 해결될 때까지 남기고 다시 시도 링크를 준다. 아이콘은 피그마 기준 14 (CLAUDE.md 예외)
type SaveStatusProps = {
  status: "saving" | "saved" | "failed";
  onRetry?: () => void;
  className?: string;
};

export function SaveStatus({ status, onRetry, className }: SaveStatusProps) {
  return (
    <div role="status" className={className}>
      <span className="flex items-center gap-4 text-label-sm">
        {status === "saving" && (
          <>
            <Spinner size={14} className="text-icon-secondary" />
            <span className="text-text-tertiary">저장 중…</span>
          </>
        )}
        {status === "saved" && (
          <>
            <IconCheck className="size-14 text-icon-secondary" />
            <span className="text-text-tertiary">저장됨</span>
          </>
        )}
        {status === "failed" && (
          <>
            <IconError className="size-14 text-icon-danger" />
            <span className="text-text-danger">저장 안 됨</span>
            <button
              type="button"
              onClick={onRetry}
              className="rounded-sm text-text-brand underline focus-visible:outline-2 focus-visible:outline-border-focus"
            >
              다시 시도
            </button>
          </>
        )}
      </span>
    </div>
  );
}
