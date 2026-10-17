"use client";

import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { IconCheck } from "@/components/icons/IconCheck";
import { IconMinus } from "@/components/icons/IconMinus";
import { cn } from "@/lib/utils";

// 피그마 Checkbox (384:4823). 상자 16, 터치 영역 20. hover는 CSS, disabled는 state로 받는다
type CheckboxProps = {
  checked?: "off" | "on" | "indeterminate";
  state?: "default" | "disabled";
  onCheckedChange?: (checked: boolean) => void;
  "aria-label"?: string;
  className?: string;
};

export function Checkbox({
  checked = "off",
  state = "default",
  onCheckedChange,
  className,
  ...props
}: CheckboxProps) {
  const isOn = checked !== "off";
  const isDisabled = state === "disabled";

  return (
    <CheckboxPrimitive.Root
      checked={checked === "indeterminate" ? "indeterminate" : isOn}
      disabled={isDisabled}
      onCheckedChange={(next) => onCheckedChange?.(next === true)}
      className={cn(
        "group inline-flex size-20 shrink-0 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-border-focus",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "flex size-16 items-center justify-center rounded-sm",
          !isOn &&
            !isDisabled &&
            "border-[1.5px] border-border-strong bg-bg-canvas group-hover:border-border-brand group-hover:bg-linear-to-r group-hover:from-bg-hover group-hover:to-bg-hover",
          !isOn && isDisabled && "border-[1.5px] border-border-default bg-bg-muted",
          isOn && !isDisabled && "bg-bg-brand text-text-on-brand group-hover:bg-bg-brand-hover",
          isOn && isDisabled && "border border-border-default bg-bg-muted text-icon-disabled",
        )}
      >
        {/* 체크 표시는 피그마 기준 14 (CLAUDE.md 아이콘 예외) */}
        {checked === "on" && <IconCheck className="size-14" />}
        {checked === "indeterminate" && <IconMinus className="size-14" />}
      </span>
    </CheckboxPrimitive.Root>
  );
}
