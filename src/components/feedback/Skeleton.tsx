import { cn } from "@/lib/utils";

// 피그마 Skeleton (397:5109). 불러오는 동안 실제 레이아웃 자리를 잡아 둔다.
// 막대 폭은 피그마 px를 부모 폭에 대한 비율로 옮겼다 (예: 320 중 296 → 92%)
type SkeletonProps = {
  type?: "list" | "card" | "text";
  className?: string;
};

// 300ms 안에 끝나는 로딩에는 띄우지 않는다 (피그마 설명). 판단은 쓰는 쪽에서 한다
function Bar({ className }: { className: string }) {
  return (
    <span
      className={cn(
        "block shrink-0 rounded-sm bg-bg-muted bg-linear-to-r from-transparent via-bg-hover to-transparent bg-size-[200%_100%] bg-no-repeat animate-shimmer motion-reduce:animate-none",
        className,
      )}
    />
  );
}

export function Skeleton({ type = "list", className }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label="불러오는 중"
      className={cn(
        "flex flex-col",
        type === "text" && "gap-8",
        type === "list" && "gap-8 px-16 py-12",
        type === "card" && "gap-12 rounded-lg border border-border-subtle bg-bg-canvas p-20",
        className,
      )}
    >
      {type === "list" && (
        <>
          <Bar className="h-16 w-[62%]" />
          <Bar className="h-12 w-full" />
          <Bar className="h-12 w-[76%]" />
          <span className="flex gap-6">
            <Bar className="h-[18px] w-48" />
            <Bar className="h-[18px] w-48" />
          </span>
        </>
      )}
      {type === "text" && (
        <>
          <Bar className="h-12 w-full" />
          <Bar className="h-12 w-[92%]" />
          <Bar className="h-12 w-[60%]" />
        </>
      )}
      {type === "card" && (
        <>
          <span className="flex items-center gap-8">
            <Bar className="size-20 rounded-full" />
            <Bar className="h-[14px] w-[120px]" />
          </span>
          <Bar className="h-12 w-full" />
          <Bar className="h-12 w-full" />
          <Bar className="h-12 w-[94%]" />
          <Bar className="h-12 w-[62%]" />
        </>
      )}
    </div>
  );
}
