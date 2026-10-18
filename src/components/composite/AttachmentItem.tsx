import { IconButton } from "@/components/base/IconButton";
import { IconFile } from "@/components/icons/IconFile";
import { IconImage } from "@/components/icons/IconImage";
import { cn } from "@/lib/utils";

// 피그마 AttachmentItem (388:4954). 첨부 파일 한 줄.
// uploading: 진행률 + 취소, done: 크기 + 삭제, failed: 이유 + 다시 시도(테두리 danger).
// 이미지 썸네일에 실제 사진을 넣는 건 업로드를 붙일 때 한다. 지금은 피그마처럼 아이콘
type AttachmentItemProps = {
  fileName: string;
  type?: "image" | "file";
  status?: "uploading" | "done" | "failed";
  // done: 크기, failed: 실패 이유
  detail?: string;
  // uploading일 때 0~100
  progress?: number;
  // uploading이면 취소, done이면 삭제, failed면 다시 시도
  onAction?: () => void;
  className?: string;
};

export function AttachmentItem({
  fileName,
  type = "file",
  status = "done",
  detail,
  progress = 0,
  onAction,
  className,
}: AttachmentItemProps) {
  const ThumbIcon = type === "image" ? IconImage : IconFile;

  return (
    <div
      className={cn(
        "flex items-center gap-12 rounded-md border bg-bg-canvas p-8",
        status === "failed" ? "border-border-danger" : "border-border-subtle",
        className,
      )}
    >
      <span className="flex size-40 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-bg-muted text-icon-secondary">
        <ThumbIcon size={20} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <span className="truncate text-label-md text-text-primary">{fileName}</span>
        {status === "uploading" && (
          <span
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${fileName} 업로드`}
            className="h-4 w-full overflow-hidden rounded-full bg-bg-muted"
          >
            <span className="block h-full rounded-full bg-bg-brand" style={{ width: `${progress}%` }} />
          </span>
        )}
        <span
          // 피그마처럼 한 줄 (넘치면 말줄임)
          className={cn("truncate text-label-sm", status === "failed" ? "text-text-danger" : "text-text-tertiary")}
        >
          {status === "uploading" ? `업로드 중 ${progress}%` : detail}
        </span>
      </div>
      <IconButton
        icon={status === "failed" ? "refresh" : "close"}
        size="sm"
        aria-label={
          status === "uploading" ? `${fileName} 업로드 취소` : status === "failed" ? `${fileName} 다시 올리기` : `${fileName} 삭제`
        }
        onClick={onAction}
      />
    </div>
  );
}
