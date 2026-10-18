import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { Icon, type IconName } from "@/components/icons/Icon";
import { Spinner } from "@/components/icons/Spinner";
import { cn } from "@/lib/utils";

// 피그마 Button (381:4938). hover·pressed는 CSS, disabled·loading은 state로 받는다
const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
  {
    variants: {
      variant: {
        primary:
          "bg-bg-brand text-text-on-brand enabled:hover:bg-bg-brand-hover enabled:active:bg-bg-brand-pressed",
        secondary:
          "border border-border-default text-text-primary enabled:hover:bg-bg-hover enabled:active:bg-bg-pressed",
        ghost: "text-text-primary enabled:hover:bg-bg-hover enabled:active:bg-bg-pressed",
        danger:
          "bg-bg-danger text-text-on-brand enabled:hover:bg-bg-danger-hover enabled:active:bg-bg-danger-pressed",
      },
      size: {
        sm: "h-32 gap-4 px-12 text-label-md",
        md: "h-40 gap-6 px-16 text-label-lg",
      },
      state: {
        default: "",
        disabled: "text-text-disabled",
        loading: "",
      },
    },
    compoundVariants: [
      { variant: ["primary", "danger"], state: "disabled", className: "bg-bg-muted" },
      { variant: "secondary", state: "disabled", className: "border-border-subtle" },
    ],
  },
);

const iconSizes = { sm: 16, md: 20 } as const;

type ButtonProps = Omit<ComponentProps<"button">, "children" | "disabled"> & {
  label: string;
  hasIcon?: boolean;
  icon?: IconName;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  state?: "default" | "disabled" | "loading";
};

export function Button({
  label,
  hasIcon = true,
  icon = "plus",
  variant = "primary",
  size = "sm",
  state = "default",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const isLoading = state === "loading";
  // 채워진 버튼은 아이콘도 글자색(on-brand), 투명 버튼은 아이콘만 icon/primary
  const iconColor =
    state === "disabled"
      ? "text-icon-disabled"
      : variant === "secondary" || variant === "ghost"
        ? "text-icon-primary"
        : undefined;

  return (
    <button
      type={type}
      disabled={state !== "default"}
      aria-busy={isLoading || undefined}
      className={cn(buttonVariants({ variant, size, state }), className)}
      {...props}
    >
      {hasIcon && (
        <Icon
          name={icon}
          size={iconSizes[size]}
          className={cn(iconColor, isLoading && "opacity-0")}
        />
      )}
      <span className={cn(isLoading && "opacity-0")}>{label}</span>
      {/* 너비를 유지하려고 라벨은 투명하게 두고 가운데에 띄운다 (피그마 설명) */}
      {isLoading && <Spinner size={iconSizes[size]} className="absolute inset-0 m-auto" />}
    </button>
  );
}
