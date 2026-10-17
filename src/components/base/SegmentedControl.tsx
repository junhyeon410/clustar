"use client";

import { ToggleGroup } from "radix-ui";
import { cn } from "@/lib/utils";

// 피그마 SegmentedControl (384:40213) + SegmentedControlItem (384:40200).
// 피그마 items는 칸 수(2·3)지만 코드에서는 칸 목록을 받는다. 칸의 selected는 value로 정해진다
type SegmentedControlProps = {
  items: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  "aria-label"?: string;
  className?: string;
};

export function SegmentedControl({
  items,
  value,
  onValueChange,
  className,
  ...props
}: SegmentedControlProps) {
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      // 선택된 칸을 다시 눌러도 선택이 풀리지 않게 한다 (항상 한 칸은 선택)
      onValueChange={(next) => next && onValueChange(next)}
      className={cn("flex h-40 gap-4 rounded-md bg-bg-muted p-4", className)}
      {...props}
    >
      {items.map((item) => (
        <ToggleGroup.Item
          key={item.value}
          value={item.value}
          className="flex h-32 min-w-0 flex-1 items-center justify-center rounded-sm px-12 text-label-md text-text-secondary focus-visible:outline-2 focus-visible:outline-border-focus data-[state=on]:bg-bg-elevated data-[state=on]:text-text-primary data-[state=on]:shadow-raised"
        >
          {item.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
