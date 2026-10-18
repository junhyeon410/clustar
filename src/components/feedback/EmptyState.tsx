import { Button } from "@/components/base/Button";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

// 피그마 EmptyState (397:5086). 비어 있는 이유가 다르면 다음 행동도 다르다:
// 처음(no-memo)은 만들기, 검색 0건은 안내만, 필터 0건은 초기화, 없는 메모는 목록으로
const contents: Record<
  EmptyStateType,
  { icon: IconName; title: string; description: string; action?: { label: string; primary?: boolean } }
> = {
  "no-memo": {
    icon: "memo-all",
    title: "아직 메모가 없어요",
    description: "떠오른 생각을 바로 적어 보세요. 태그를 달아 두면 나중에 AI가 묶어서 정리해 줘요.",
    action: { label: "새 메모", primary: true },
  },
  "no-search": {
    icon: "search",
    title: "검색 결과가 없어요",
    description: "다른 단어로 찾아보거나, 띄어쓰기를 바꿔 보세요.",
  },
  "no-filter": {
    icon: "filter",
    title: "조건에 맞는 메모가 없어요",
    description: "태그나 기간 조건을 줄이면 더 많은 메모가 보여요.",
    action: { label: "필터 초기화" },
  },
  "not-found": {
    icon: "warning",
    title: "메모를 찾을 수 없어요",
    description: "삭제됐거나 링크가 잘못됐을 수 있어요.",
    action: { label: "모든 메모로" },
  },
};

type EmptyStateType = "no-memo" | "no-search" | "no-filter" | "not-found";

type EmptyStateProps = {
  type: EmptyStateType;
  onAction?: () => void;
  className?: string;
};

export function EmptyState({ type, onAction, className }: EmptyStateProps) {
  const content = contents[type];

  return (
    <div className={cn("flex w-[320px] flex-col items-center gap-16 px-24 py-32 text-center", className)}>
      <span className="flex size-48 items-center justify-center rounded-full bg-bg-muted text-icon-secondary">
        <Icon name={content.icon} size={24} />
      </span>
      <div className="flex flex-col gap-4">
        <p className="text-title-sm text-text-primary">{content.title}</p>
        <p className="text-body-md text-text-secondary">{content.description}</p>
      </div>
      {content.action && (
        <Button
          label={content.action.label}
          variant={content.action.primary ? "primary" : "secondary"}
          size="md"
          icon="plus"
          hasIcon={Boolean(content.action.primary)}
          onClick={onAction}
        />
      )}
    </div>
  );
}
