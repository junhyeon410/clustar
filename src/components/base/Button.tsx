import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { Icon, type IconName } from "@/components/icons/Icon";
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
      {isLoading && <Spinner size={iconSizes[size]} />}
    </button>
  );
}

// 너비를 유지하려고 라벨은 투명하게 두고 가운데에 띄운다 (피그마 설명)
function Spinner({ size }: { size: 16 | 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="absolute inset-0 m-auto animate-spin motion-reduce:animate-none"
    >
      <path
        d="M16 8C16 9.58225 15.5308 11.129 14.6518 12.4446C13.7727 13.7602 12.5233 14.7855 11.0615 15.391C9.59966 15.9965 7.99113 16.155 6.43928 15.8463C4.88743 15.5376 3.46197 14.7757 2.34315 13.6569C1.22433 12.538 0.462403 11.1126 0.153721 9.56072C-0.15496 8.00887 0.00346629 6.40034 0.608967 4.93853C1.21447 3.47672 2.23985 2.22729 3.55544 1.34824C4.87103 0.469192 6.41775 -1.88681e-08 8 0V1.76C6.76585 1.76 5.55941 2.12597 4.53325 2.81163C3.50708 3.49729 2.70729 4.47184 2.235 5.61206C1.7627 6.75227 1.63913 8.00692 1.8799 9.21736C2.12068 10.4278 2.71498 11.5397 3.58766 12.4123C4.46034 13.285 5.5722 13.8793 6.78264 14.1201C7.99308 14.3609 9.24774 14.2373 10.3879 13.765C11.5282 13.2927 12.5027 12.4929 13.1884 11.4668C13.874 10.4406 14.24 9.23416 14.24 8H16Z"
        fill="currentColor"
      />
    </svg>
  );
}
