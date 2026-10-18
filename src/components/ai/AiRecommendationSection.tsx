import { Button } from "@/components/base/Button";
import { CountBadge } from "@/components/base/CountBadge";
import { Skeleton } from "@/components/feedback/Skeleton";
import { IconAi } from "@/components/icons/IconAi";
import { IconChevronDown } from "@/components/icons/IconChevronDown";
import { IconChevronUp } from "@/components/icons/IconChevronUp";
import { IconWarning } from "@/components/icons/IconWarning";
import { cn } from "@/lib/utils";

// 피그마 AiRecommendationItem (402:5313). 담기 → added(담음), 담음을 다시 누르면 뺀다. 10개가 차면 disabled
type AiRecommendationItemProps = {
  title: string;
  meta: string;
  state?: "default" | "added" | "disabled";
  onToggle?: () => void;
};

export function AiRecommendationItem({ title, meta, state = "default", onToggle }: AiRecommendationItemProps) {
  const isDisabled = state === "disabled";

  return (
    <div className="flex h-52 items-center gap-12 rounded-md px-12 py-8">
      <div className="flex min-w-0 flex-1 flex-col gap-2 text-label-md">
        <span className={cn("truncate", isDisabled ? "text-text-disabled" : "text-text-primary")}>{title}</span>
        <span className={cn("truncate text-label-sm", isDisabled ? "text-text-disabled" : "text-text-tertiary")}>
          {meta}
        </span>
      </div>
      {state === "added" ? (
        <Button label="담음" variant="ghost" icon="check" onClick={onToggle} aria-label={`${title} 빼기`} />
      ) : (
        <Button
          label="담기"
          variant="secondary"
          icon="plus"
          state={isDisabled ? "disabled" : "default"}
          onClick={onToggle}
          aria-label={`${title} 담기`}
        />
      )}
    </div>
  );
}

// 피그마 AiRecommendationSection (402:5419). AI 패널 맨 위(AI-15).
// 접힌 상태에서도 추천 개수를 배지로 보여준다. 피그마 content: has · limit · loading · none
type AiRecommendationSectionProps = {
  isExpanded: boolean;
  onExpandedChange: (isExpanded: boolean) => void;
  content: "has" | "limit" | "loading" | "none";
  items?: { id: string; title: string; meta: string; isAdded: boolean }[];
  onToggleItem?: (id: string) => void;
  className?: string;
};

export function AiRecommendationSection({
  isExpanded,
  onExpandedChange,
  content,
  items = [],
  onToggleItem,
  className,
}: AiRecommendationSectionProps) {
  const hasItems = content === "has" || content === "limit";

  return (
    <section className={cn("flex flex-col gap-8", className)}>
      <button
        type="button"
        onClick={() => onExpandedChange(!isExpanded)}
        aria-expanded={isExpanded}
        className="flex items-center gap-8 rounded-md border border-border-brand-subtle bg-bg-brand-subtle px-16 py-8 text-left focus-visible:outline-2 focus-visible:outline-border-focus"
      >
        <IconAi size={20} className="text-icon-brand" />
        <h3 className="flex-1 text-label-md text-text-brand">AI 추천 메모</h3>
        {hasItems && <CountBadge count={items.length} variant="brand" />}
        {isExpanded ? (
          <IconChevronUp size={20} className="text-icon-brand" />
        ) : (
          <IconChevronDown size={20} className="text-icon-brand" />
        )}
      </button>
      {isExpanded && (
        <div className="flex flex-col gap-2 rounded-md bg-bg-subtle p-8">
          {hasItems &&
            items.map((item) => (
              <AiRecommendationItem
                key={item.id}
                title={item.title}
                meta={item.meta}
                state={item.isAdded ? "added" : content === "limit" ? "disabled" : "default"}
                onToggle={() => onToggleItem?.(item.id)}
              />
            ))}
          {content === "limit" && (
            <p className="flex items-center gap-6 px-12 py-4 text-label-sm text-text-warning">
              <IconWarning size={16} className="text-icon-warning" />
              메모를 10개 담아서 더 담을 수 없어요.
            </p>
          )}
          {content === "loading" && <Skeleton type="text" className="p-8" />}
          {content === "none" && (
            <div className="flex flex-col gap-4 p-8">
              <p className="text-label-md text-text-primary">추천할 메모가 없어요</p>
              <p className="text-label-sm text-text-secondary">
                지금 메모와 이어지는 메모를 찾지 못했어요. 본문을 조금 더 쓰면 다시 찾아볼게요.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
