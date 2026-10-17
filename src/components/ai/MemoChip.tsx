import { IconClose } from "@/components/icons/IconClose";
import { IconFile } from "@/components/icons/IconFile";
import { cn } from "@/lib/utils";

// 피그마 MemoChip (386:4942). 프롬프트 입력창에 담긴 메모. 제목은 120에서 말줄임.
// state=deleted(AI 기록의 삭제된 메모)는 AI 기록 화면을 만들 때 추가한다
type MemoChipProps = {
  label: string;
  isRemovable?: boolean;
  onRemove?: () => void;
  className?: string;
};

export function MemoChip({ label, isRemovable = true, onRemove, className }: MemoChipProps) {
  return (
    <span
      className={cn(
        "inline-flex h-28 shrink-0 items-center gap-4 rounded-sm border border-border-default bg-bg-canvas px-8",
        className,
      )}
    >
      <IconFile size={16} className="text-icon-secondary" />
      <span className="max-w-[120px] truncate text-label-sm text-text-primary">{label}</span>
      {isRemovable && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${label} 빼기`}
          className="inline-flex rounded-sm text-icon-secondary focus-visible:outline-2 focus-visible:outline-border-focus"
        >
          {/* 칩 안에서만 14 허용 (피그마 기준, CLAUDE.md 예외) */}
          <IconClose className="size-14" />
        </button>
      )}
    </span>
  );
}
