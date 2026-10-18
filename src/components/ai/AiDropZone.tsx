import { cva } from "class-variance-authority";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

// 피그마 AiDropZone (470:45040). 카드 드래그 중 AI 패널 본문을 덮는 드롭 영역
const zoneVariants = cva("flex flex-col items-center justify-center rounded-xl px-24 text-center", {
  variants: {
    state: {
      ready: "border-[1.5px] border-dashed border-border-brand bg-bg-subtle",
      over: "border-2 border-border-brand bg-bg-brand-subtle",
      duplicate: "border-[1.5px] border-dashed border-border-default bg-bg-subtle",
      full: "border-[1.5px] border-dashed border-border-danger bg-bg-danger-subtle",
    },
  },
});

const tileVariants = cva("flex rounded-lg p-12", {
  variants: {
    state: {
      ready: "bg-bg-brand-subtle text-icon-brand",
      over: "bg-bg-brand text-text-on-brand",
      duplicate: "border border-border-subtle bg-bg-elevated text-icon-secondary",
      full: "border border-border-subtle bg-bg-elevated text-icon-danger",
    },
  },
});

const icons: Record<AiDropZoneState, IconName> = {
  ready: "ai",
  over: "ai",
  duplicate: "info",
  full: "warning",
};

type AiDropZoneState = "ready" | "over" | "duplicate" | "full";

type AiDropZoneProps = {
  state?: AiDropZoneState;
  // 지금 담긴 메모 수. ready는 "담은 메모 n / 10", over는 "n+1 / 10이 돼요"
  count: number;
  max: number;
  className?: string;
};

export function AiDropZone({ state = "ready", count, max, className }: AiDropZoneProps) {
  const texts = {
    ready: ["여기에 놓으면 AI 채팅에 담겨요", `담은 메모 ${count} / ${max}`],
    over: ["놓아서 담기", `${count + 1} / ${max}이 돼요`],
    duplicate: ["이미 담은 메모예요", "같은 메모는 한 번만 담을 수 있어요"],
    full: [`최대 ${max}개까지 담을 수 있어요`, "담은 메모를 하나 빼고 다시 놓아 주세요"],
  }[state];

  return (
    <div className={cn(zoneVariants({ state }), className)}>
      <div className={tileVariants({ state })}>
        <Icon name={icons[state]} size={24} />
      </div>
      <p
        className={cn(
          "mt-16 text-title-sm",
          state === "full" ? "text-text-danger" : state === "over" ? "text-text-brand" : "text-text-primary",
        )}
      >
        {texts[0]}
      </p>
      <p className={cn("mt-4 text-label-sm", state === "over" ? "text-text-brand" : "text-text-tertiary")}>
        {texts[1]}
      </p>
    </div>
  );
}
