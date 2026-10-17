"use client";

import { ToggleGroup } from "radix-ui";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

export type Format = "brief" | "structure" | "summary";

const formats: { value: Format; label: string; icon: IconName }[] = [
  { value: "brief", label: "정리본", icon: "format-brief" },
  { value: "structure", label: "구조화", icon: "format-structure" },
  { value: "summary", label: "요약본", icon: "format-summary" },
];

// 피그마 FormatOptionGroup (398:5093) + FormatOptionButton (398:5092).
// 셋 중 하나는 항상 선택. 선택 칸은 SegmentedControl과 같은 흰 배경 + 그림자
type FormatOptionGroupProps = {
  value: Format;
  onValueChange: (value: Format) => void;
  disabled?: boolean;
  className?: string;
};

export function FormatOptionGroup({
  value,
  onValueChange,
  disabled = false,
  className,
}: FormatOptionGroupProps) {
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      onValueChange={(next) => next && onValueChange(next as Format)}
      disabled={disabled}
      aria-label="출력 형식"
      className={cn("flex gap-2 rounded-md bg-bg-muted p-2", className)}
    >
      {formats.map((format) => (
        // 아이콘만 있으니 이름은 aria-label로. 툴팁은 Tooltip을 만든 뒤 붙인다
        <ToggleGroup.Item
          key={format.value}
          value={format.value}
          aria-label={format.label}
          className="flex size-32 items-center justify-center rounded-sm text-icon-secondary focus-visible:outline-2 focus-visible:outline-border-focus enabled:data-[state=off]:hover:bg-bg-hover enabled:data-[state=on]:bg-bg-canvas enabled:data-[state=on]:text-icon-primary enabled:data-[state=on]:shadow-raised disabled:text-icon-disabled"
        >
          <Icon name={format.icon} size={20} />
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
