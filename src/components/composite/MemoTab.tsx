import { IconButton } from "@/components/base/IconButton";
import { cn } from "@/lib/utils";

// 피그마 MemoTab (387:4997). 너비 180, 제목은 말줄임. hover는 CSS(inactive일 때만)
type MemoTabProps = {
  label: string;
  state?: "active" | "inactive";
  // 저장 안 된 변경이 있을 때 파란 점. 저장 실패 시 계속 남는다
  isUnsaved?: boolean;
  onSelect?: () => void;
  onClose?: () => void;
  className?: string;
};

export function MemoTab({
  label,
  state = "inactive",
  isUnsaved = false,
  onSelect,
  onClose,
  className,
}: MemoTabProps) {
  const isActive = state === "active";

  return (
    <div
      className={cn(
        "flex h-40 w-[180px] shrink-0 items-center gap-6 rounded-md pr-8 pl-12",
        isActive ? "border border-border-subtle bg-bg-elevated" : "group hover:bg-bg-hover",
        className,
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "min-w-0 flex-1 truncate rounded-sm text-left focus-visible:outline-2 focus-visible:outline-border-focus",
          isActive
            ? "text-title-sm text-text-primary"
            : "text-label-md text-text-secondary group-hover:text-text-primary",
        )}
      >
        {label}
      </button>
      {isUnsaved && (
        <span role="img" aria-label="저장 안 됨" className="size-6 shrink-0 rounded-full bg-bg-brand" />
      )}
      <IconButton icon="close" size="sm" aria-label={`${label} 닫기`} onClick={onClose} />
    </div>
  );
}
