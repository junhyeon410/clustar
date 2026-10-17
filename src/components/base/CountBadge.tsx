import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// 피그마 CountBadge (384:40170). brand는 새로 생긴 것·주목이 필요한 것만
const countBadgeVariants = cva(
  "inline-flex h-20 min-w-20 shrink-0 items-center justify-center rounded-full px-6 text-label-sm",
  {
    variants: {
      variant: {
        neutral: "bg-bg-muted text-text-secondary",
        brand: "bg-bg-brand text-text-on-brand",
      },
    },
  },
);

type CountBadgeProps = {
  count: number;
  variant?: "neutral" | "brand";
  className?: string;
};

export function CountBadge({ count, variant = "neutral", className }: CountBadgeProps) {
  return (
    <span className={cn(countBadgeVariants({ variant }), className)}>
      {count > 99 ? "99+" : count}
    </span>
  );
}
