import { Checkbox } from "@/components/base/Checkbox";
import { TagChip, type TagColor } from "@/components/base/TagChip";
import { IconImage } from "@/components/icons/IconImage";
import { cn } from "@/lib/utils";

// 피그마 MemoListItem (387:4954). 제목 1줄 + 미리보기 2줄 + 태그·날짜.
// hover는 CSS, selected는 state로 받는다. 피그마 hasTags는 tags가 있는지로 정해진다.
// state=disabled는 피그마에 없는 값: 선택 모드에서 10개가 차서 더 담을 수 없을 때 체크박스만 비활성
type MemoListItemProps = {
  title?: string;
  preview: string;
  date: string;
  tags?: { label: string; color: TagColor }[];
  hasThumbnail?: boolean;
  // AI 패널에 담을 메모를 고르는 중. 줄 전체가 체크박스의 라벨이 된다
  isSelectMode?: boolean;
  state?: "default" | "selected" | "disabled";
  // 선택 모드에서는 체크를 바꿀 때, 아니면 줄을 눌렀을 때
  onClick?: () => void;
  className?: string;
};

export function MemoListItem({
  title,
  preview,
  date,
  tags = [],
  hasThumbnail = false,
  isSelectMode = false,
  state = "default",
  onClick,
  className,
}: MemoListItemProps) {
  // 제목이 없으면 본문 첫 줄을 제목으로 쓴다 (피그마 설명)
  const displayTitle = title || preview.split("\n")[0];
  const isSelected = state === "selected";
  const rowClass = cn(
    "flex w-full items-start gap-12 rounded-md px-16 py-12 text-left",
    isSelected ? "bg-bg-selected" : state === "default" && "hover:bg-bg-hover",
    className,
  );

  // button·label 안이라 블록 태그 대신 span을 쓴다
  const content = (
    <>
      <span className="flex min-w-0 flex-1 flex-col gap-4">
        <span className="truncate text-title-sm text-text-primary">{displayTitle}</span>
        <span className="line-clamp-2 text-body-md text-text-secondary">{preview}</span>
        <span className="flex items-center gap-6">
          {tags.length > 0 && (
            <span className="flex gap-4">
              {tags.map((tag) => (
                <TagChip key={tag.label} label={tag.label} color={tag.color} size="sm" />
              ))}
            </span>
          )}
          <span className="whitespace-nowrap text-label-sm text-text-tertiary">{date}</span>
        </span>
      </span>
      {hasThumbnail && (
        <span className="flex size-56 shrink-0 items-center justify-center overflow-hidden rounded-md bg-bg-muted text-icon-secondary">
          <IconImage size={20} />
        </span>
      )}
    </>
  );

  if (isSelectMode) {
    return (
      <label className={rowClass}>
        <Checkbox
          checked={isSelected ? "on" : "off"}
          state={state === "disabled" ? "disabled" : "default"}
          onCheckedChange={onClick}
          aria-label={displayTitle}
        />
        {content}
      </label>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isSelected || undefined}
      className={cn(rowClass, "focus-visible:outline-2 focus-visible:outline-border-focus")}
    >
      {content}
    </button>
  );
}
