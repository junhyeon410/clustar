import { TagChip, type TagColor } from "@/components/base/TagChip";
import { IconImage } from "@/components/icons/IconImage";
import { cn } from "@/lib/utils";

// 피그마 MemoListItem (387:4954). 제목 1줄 + 미리보기 2줄 + 태그·날짜.
// hover는 CSS, selected는 state로 받는다. 피그마 hasTags는 tags가 있는지로 정해진다.
// isSelectMode(체크박스)는 Checkbox를 만들 때 추가한다
type MemoListItemProps = {
  title?: string;
  preview: string;
  date: string;
  tags?: { label: string; color: TagColor }[];
  hasThumbnail?: boolean;
  state?: "default" | "selected";
  onClick?: () => void;
  className?: string;
};

export function MemoListItem({
  title,
  preview,
  date,
  tags = [],
  hasThumbnail = false,
  state = "default",
  onClick,
  className,
}: MemoListItemProps) {
  // 제목이 없으면 본문 첫 줄을 제목으로 쓴다 (피그마 설명)
  const displayTitle = title || preview.split("\n")[0];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={state === "selected" || undefined}
      className={cn(
        "flex w-full items-start gap-12 rounded-md px-16 py-12 text-left focus-visible:outline-2 focus-visible:outline-border-focus",
        state === "selected" ? "bg-bg-selected" : "hover:bg-bg-hover",
        className,
      )}
    >
      {/* button 안이라 블록 태그 대신 span을 쓴다 */}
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
    </button>
  );
}
