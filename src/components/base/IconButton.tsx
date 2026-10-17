import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

// 피그마 IconButton (383:40335). hover·pressed는 CSS, selected·disabled는 state로 받는다
const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
  {
    variants: {
      variant: {
        ghost: "",
        subtle: "bg-bg-muted",
      },
      size: {
        sm: "size-24 rounded-sm",
        md: "size-32 rounded-md",
        lg: "size-40 rounded-md",
      },
      state: {
        default: "text-icon-secondary enabled:hover:text-icon-primary enabled:active:text-icon-primary",
        selected: "",
        disabled: "text-icon-disabled",
      },
    },
    compoundVariants: [
      {
        variant: "ghost",
        state: "default",
        className: "enabled:hover:bg-bg-hover enabled:active:bg-bg-pressed",
      },
      { variant: "ghost", state: "selected", className: "bg-bg-selected text-icon-primary" },
      // subtle은 bg/muted 위에 bg/hover·bg/pressed 반투명층을 겹친다 (피그마와 같은 방식)
      {
        variant: "subtle",
        state: "default",
        className:
          "enabled:hover:bg-linear-to-r enabled:hover:from-bg-hover enabled:hover:to-bg-hover enabled:active:bg-linear-to-r enabled:active:from-bg-pressed enabled:active:to-bg-pressed",
      },
      { variant: "subtle", state: "selected", className: "bg-bg-brand-subtle text-icon-brand" },
    ],
  },
);

const iconSizes = { sm: 16, md: 20, lg: 24 } as const;

type IconButtonProps = Omit<ComponentProps<"button">, "children" | "disabled"> & {
  icon: IconName;
  // 글자가 없으므로 이름을 꼭 받는다. 툴팁도 같은 이름을 쓴다
  "aria-label": string;
  variant?: "ghost" | "subtle";
  size?: "sm" | "md" | "lg";
  state?: "default" | "selected" | "disabled";
};

export function IconButton({
  icon,
  variant = "ghost",
  size = "sm",
  state = "default",
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={state === "disabled"}
      aria-pressed={state === "selected" || undefined}
      className={cn(iconButtonVariants({ variant, size, state }), className)}
      {...props}
    >
      <Icon name={icon} size={iconSizes[size]} />
    </button>
  );
}
