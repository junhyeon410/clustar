import { Checkbox } from "@/components/base/Checkbox";
import { TagChip, type TagColor } from "@/components/base/TagChip";
import { IconAttach } from "@/components/icons/IconAttach";
import { IconImage } from "@/components/icons/IconImage";
import { cn } from "@/lib/utils";

// 피그마 MemoCard (409:8018). MemoListItem과 같은 정보 + 첨부 수·이미지 수. 2열 그리드에 놓는다.
// hover는 CSS, selected·dragging·placeholder는 state로 받는다.
// dragging은 끌고 있는 카드(드래그 오버레이), placeholder는 끄는 동안 원래 자리에 남는 빈칸.
// state=disabled는 MemoListItem과 같이 선택 모드에서 10개가 찼을 때 체크박스만 비활성
type MemoCardProps = {
  title?: string;
  preview: string;
  date: string;
  tags?: { label: string; color: TagColor }[];
  files: number;
  images: number;
  isSelectMode?: boolean;
  state?: "default" | "selected" | "disabled" | "dragging" | "placeholder";
  onClick?: () => void;
  className?: string;
};

export function MemoCard({
  title,
  preview,
  date,
  tags = [],
  files,
  images,
  isSelectMode = false,
  state = "default",
  onClick,
  className,
}: MemoCardProps) {
  const displayTitle = title || preview.split("\n")[0];
  const isSelected = state === "selected";
  const isPlaceholder = state === "placeholder";
  const cardClass = cn(
    "flex w-full flex-col gap-12 rounded-lg p-20 text-left",
    {
      default: "border border-border-subtle bg-bg-canvas hover:border-border-default hover:shadow-hover",
      disabled: "border border-border-subtle bg-bg-canvas",
      selected: "border-[1.5px] border-border-focus bg-bg-canvas",
      dragging: "border-[1.5px] border-border-brand bg-bg-canvas shadow-drag",
      placeholder: "border-[1.5px] border-dashed border-border-default bg-bg-subtle",
    }[state],
    className,
  );

  // button·label 안이라 블록 태그 대신 span을 쓴다
  const content = (
    <span className={cn("contents", isPlaceholder && "*:opacity-0")}>
      <span className="flex items-center gap-8">
        {isSelectMode && (
          <Checkbox
            checked={isSelected ? "on" : "off"}
            state={state === "disabled" ? "disabled" : "default"}
            onCheckedChange={onClick}
            aria-label={displayTitle}
          />
        )}
        <span className="flex min-w-0 flex-1 gap-4 overflow-hidden">
          {tags.map((tag) => (
            <TagChip key={tag.label} label={tag.label} color={tag.color} size="sm" />
          ))}
        </span>
        <span className="whitespace-nowrap text-label-sm text-text-tertiary">{date}</span>
      </span>
      <span className="flex flex-col gap-6">
        <span className="truncate text-title-sm text-text-primary">{displayTitle}</span>
        {/* 카드 높이를 맞추려고 항상 두 줄 자리를 차지한다 (피그마 설명) */}
        <span className="line-clamp-2 min-h-44 text-body-md text-text-secondary">{preview}</span>
      </span>
      <span className="flex justify-end gap-12 text-label-sm text-text-tertiary">
        <span className="flex items-center gap-4">
          <IconAttach size={16} className="text-icon-secondary" />
          <span className="sr-only">첨부</span>
          {files}
        </span>
        <span className="flex items-center gap-4">
          <IconImage size={16} className="text-icon-secondary" />
          <span className="sr-only">이미지</span>
          {images}
        </span>
      </span>
    </span>
  );

  if (isSelectMode) {
    return <label className={cardClass}>{content}</label>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(cardClass, "focus-visible:outline-2 focus-visible:outline-border-focus")}
    >
      {content}
    </button>
  );
}
