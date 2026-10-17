import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// 아이콘 크기는 16·20·24만 (docs/design/아이콘.md)
export type IconSize = 16 | 20 | 24;

export type IconProps = Omit<ComponentProps<"svg">, "width" | "height"> & {
  size?: IconSize;
};

// 색은 currentColor. 부모에서 text-icon-* 로 칠한다
export function IconBase({ size = 24, className, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}
