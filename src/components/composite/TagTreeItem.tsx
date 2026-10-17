import { CountBadge } from "@/components/base/CountBadge";
import type { TagColor } from "@/components/base/TagChip";
import { IconChevronDown } from "@/components/icons/IconChevronDown";
import { IconChevronRight } from "@/components/icons/IconChevronRight";
import { cn } from "@/lib/utils";

// 클래스 이름을 조립하면 Tailwind가 못 찾으므로 그대로 적는다
const dotColors: Record<TagColor, string> = {
  default: "bg-tag-default-dot",
  rose: "bg-tag-rose-dot",
  orange: "bg-tag-orange-dot",
  amber: "bg-tag-amber-dot",
  lime: "bg-tag-lime-dot",
  green: "bg-tag-green-dot",
  teal: "bg-tag-teal-dot",
  cyan: "bg-tag-cyan-dot",
  sky: "bg-tag-sky-dot",
  violet: "bg-tag-violet-dot",
  magenta: "bg-tag-magenta-dot",
};

// 피그마 TagTreeItem (386:4926). 한 단계에 16 들여쓰기. hover는 CSS, selected는 state로 받는다.
// 피그마 속성 children(펼침·접힘·하위 없음)은 React children과 겹쳐서 expansion으로 부른다
type TagTreeItemProps = {
  label: string;
  color?: TagColor;
  depth?: 1 | 2 | 3;
  expansion?: "expanded" | "collapsed" | "leaf";
  hasCount?: boolean;
  count?: number;
  state?: "default" | "selected";
  onSelect?: () => void;
  onToggle?: () => void;
  className?: string;
};

export function TagTreeItem({
  label,
  color = "default",
  depth = 1,
  expansion = "leaf",
  hasCount = true,
  count = 0,
  state = "default",
  onSelect,
  onToggle,
  className,
}: TagTreeItemProps) {
  const isSelected = state === "selected";

  return (
    <div
      className={cn(
        "flex h-36 w-full items-center gap-6 rounded-md px-8",
        isSelected ? "bg-bg-selected" : "hover:bg-bg-hover",
        className,
      )}
    >
      {/* 들여쓰기 칸 (피그마 indent 레이어와 같은 구조) */}
      {depth > 1 && <span className={cn("shrink-0", depth === 2 ? "w-16" : "w-32")} />}
      {expansion === "leaf" ? (
        <span className="size-16 shrink-0" />
      ) : (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expansion === "expanded"}
          aria-label={`${label} ${expansion === "expanded" ? "접기" : "펼치기"}`}
          className="shrink-0 rounded-sm text-icon-secondary focus-visible:outline-2 focus-visible:outline-border-focus"
        >
          {expansion === "expanded" ? <IconChevronDown size={16} /> : <IconChevronRight size={16} />}
        </button>
      )}
      <button
        type="button"
        onClick={onSelect}
        aria-current={isSelected || undefined}
        className="flex min-w-0 flex-1 items-center gap-6 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-border-focus"
      >
        <span className={cn("size-8 shrink-0 rounded-full", dotColors[color])} />
        <span
          className={cn(
            "min-w-0 flex-1 truncate text-text-primary",
            isSelected ? "text-title-sm" : "text-label-md",
          )}
        >
          {label}
        </span>
        {hasCount && <CountBadge count={count} />}
      </button>
    </div>
  );
}
