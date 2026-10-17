import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

// 피그마 RailItem (386:4715). 왼쪽 레일 메뉴. hover는 CSS, selected는 state로 받는다
type RailItemProps = Omit<ComponentProps<typeof Link>, "children"> & {
  icon: IconName;
  label: string;
  state?: "default" | "selected";
};

export function RailItem({ icon, label, state = "default", className, ...props }: RailItemProps) {
  const isSelected = state === "selected";

  return (
    <Link
      aria-current={isSelected ? "page" : undefined}
      className={cn(
        "flex size-56 flex-col items-center gap-4 rounded-md px-4 py-8 text-label-sm focus-visible:outline-2 focus-visible:outline-border-focus",
        isSelected
          ? "bg-bg-selected text-text-primary"
          : "group text-text-secondary hover:bg-bg-hover hover:text-text-primary",
        className,
      )}
      {...props}
    >
      <Icon
        name={icon}
        size={24}
        className={
          isSelected ? "text-icon-primary" : "text-icon-secondary group-hover:text-icon-primary"
        }
      />
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}
