import { cn } from "@/lib/utils";

// 피그마 Divider (384:40176). horizontal은 너비를, vertical은 높이를 부모에 맞춘다
type DividerProps = {
  direction?: "horizontal" | "vertical";
  className?: string;
};

export function Divider({ direction = "horizontal", className }: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={direction}
      className={cn(
        "shrink-0 bg-border-subtle",
        direction === "horizontal" ? "h-px w-full" : "w-px self-stretch",
        className,
      )}
    />
  );
}
