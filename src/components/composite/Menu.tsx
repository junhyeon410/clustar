"use client";

import type { ReactNode } from "react";
import { DropdownMenu } from "radix-ui";
import { Divider } from "@/components/base/Divider";
import { Icon, type IconName } from "@/components/icons/Icon";
import { IconCheck } from "@/components/icons/IconCheck";
import { cn } from "@/lib/utils";

// 피그마 Menu (392:4912). MenuItem을 담는 팝오버. 그룹 사이는 MenuSeparator, danger 항목은 맨 아래.
// children: 메뉴 항목들, trigger: 메뉴를 여는 버튼
type MenuProps = {
  trigger: ReactNode;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "end";
};

export function Menu({ trigger, children, open, onOpenChange, align = "end" }: MenuProps) {
  return (
    <DropdownMenu.Root open={open} onOpenChange={onOpenChange}>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={8}
          className="z-10 flex w-[228px] flex-col gap-2 rounded-lg border border-border-subtle bg-bg-elevated p-4 shadow-floating"
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// 피그마 MenuItem (392:4908). hover는 Radix가 붙이는 data-highlighted(마우스·키보드 모두)로 칠한다.
// type=danger는 되돌리기 어려운 동작에만. isChecked는 단일 선택 메뉴의 현재 값
type MenuItemProps = {
  label: string;
  hasIcon?: boolean;
  icon?: IconName;
  isChecked?: boolean;
  type?: "default" | "danger";
  state?: "default" | "disabled";
  onSelect?: () => void;
};

export function MenuItem({
  label,
  hasIcon = true,
  icon = "clock",
  isChecked = false,
  type = "default",
  state = "default",
  onSelect,
}: MenuItemProps) {
  const isDisabled = state === "disabled";
  const isDanger = type === "danger";

  return (
    <DropdownMenu.Item
      disabled={isDisabled}
      onSelect={onSelect}
      className={cn(
        "flex h-36 cursor-default items-center gap-8 rounded-md px-8 text-label-md outline-none",
        isDisabled
          ? "text-text-disabled"
          : isDanger
            ? "text-text-danger data-highlighted:bg-bg-danger-subtle"
            : "text-text-primary data-highlighted:bg-bg-hover",
      )}
    >
      {hasIcon && (
        <Icon
          name={icon}
          size={16}
          className={isDisabled ? "text-icon-disabled" : isDanger ? "text-icon-danger" : "text-icon-secondary"}
        />
      )}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {isChecked && <IconCheck size={16} className={isDisabled ? "text-icon-disabled" : "text-icon-brand"} />}
    </DropdownMenu.Item>
  );
}

// 메뉴 그룹 사이 구분선 (피그마 Menu 안의 divider: 위아래 4)
export function MenuSeparator() {
  return (
    <DropdownMenu.Separator className="py-4">
      <Divider />
    </DropdownMenu.Separator>
  );
}
