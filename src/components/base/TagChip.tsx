import { cva } from "class-variance-authority";
import { IconClose } from "@/components/icons/IconClose";
import { cn } from "@/lib/utils";

export const tagColors = [
  "default",
  "rose",
  "orange",
  "amber",
  "lime",
  "green",
  "teal",
  "cyan",
  "sky",
  "violet",
  "magenta",
] as const;

export type TagColor = (typeof tagColors)[number];

// 피그마 TagChip (384:40147). hover는 tag/{색}/bg 위에 bg/hover 반투명층을 겹친다
const tagChipVariants = cva(
  "inline-flex shrink-0 items-center whitespace-nowrap rounded-sm hover:bg-linear-to-r hover:from-bg-hover hover:to-bg-hover",
  {
    variants: {
      color: {
        default: "bg-tag-default-bg text-tag-default-text",
        rose: "bg-tag-rose-bg text-tag-rose-text",
        orange: "bg-tag-orange-bg text-tag-orange-text",
        amber: "bg-tag-amber-bg text-tag-amber-text",
        lime: "bg-tag-lime-bg text-tag-lime-text",
        green: "bg-tag-green-bg text-tag-green-text",
        teal: "bg-tag-teal-bg text-tag-teal-text",
        cyan: "bg-tag-cyan-bg text-tag-cyan-text",
        sky: "bg-tag-sky-bg text-tag-sky-text",
        violet: "bg-tag-violet-bg text-tag-violet-text",
        magenta: "bg-tag-magenta-bg text-tag-magenta-text",
      },
      size: {
        sm: "h-20 gap-2 px-6 text-label-sm",
        md: "h-24 gap-4 px-8 text-label-md",
      },
    },
  },
);

type TagChipProps = {
  label: string;
  color?: TagColor;
  size?: "sm" | "md";
  isRemovable?: boolean;
  onRemove?: () => void;
  className?: string;
};

export function TagChip({
  label,
  color = "default",
  size = "sm",
  isRemovable = false,
  onRemove,
  className,
}: TagChipProps) {
  return (
    <span className={cn(tagChipVariants({ color, size }), className)}>
      {label}
      {isRemovable && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${label} 태그 빼기`}
          className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-border-focus"
        >
          {/* 칩 안에서만 12·14 허용 (피그마 기준, CLAUDE.md 예외) */}
          <IconClose className={size === "sm" ? "size-12" : "size-14"} />
        </button>
      )}
    </span>
  );
}
