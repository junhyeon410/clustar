"use client";

import { useId, type ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { IconSearch } from "@/components/icons/IconSearch";
import { cn } from "@/lib/utils";

// 피그마 TextField (384:4780). hover·focus는 CSS, error·disabled는 state로 받는다.
// 피그마의 isFilled는 값 유무로 input이 알아서 바꾼다 (placeholder ↔ 값)
const fieldVariants = cva(
  "flex h-40 items-center gap-8 overflow-hidden rounded-md border px-12",
  {
    variants: {
      state: {
        default:
          "border-border-default bg-bg-canvas hover:not-focus-within:border-border-strong focus-within:border-[1.5px] focus-within:border-border-focus",
        error: "border-[1.5px] border-border-danger bg-bg-canvas",
        disabled: "border-border-subtle bg-bg-muted",
      },
    },
  },
);

type TextFieldProps = Omit<ComponentProps<"input">, "disabled" | "size"> & {
  variant?: "default" | "search";
  state?: "default" | "error" | "disabled";
  hasHelper?: boolean;
  helperText?: string;
};

export function TextField({
  variant = "default",
  state = "default",
  hasHelper = false,
  helperText,
  className,
  ...props
}: TextFieldProps) {
  const helperId = useId();
  // error는 도움말을 항상 켠다 (피그마 설명)
  const showHelper = Boolean(helperText) && (hasHelper || state === "error");

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className={fieldVariants({ state })}>
        {variant === "search" && (
          <IconSearch
            size={16}
            className={state === "disabled" ? "text-icon-disabled" : "text-icon-secondary"}
          />
        )}
        <input
          disabled={state === "disabled"}
          aria-invalid={state === "error" || undefined}
          aria-describedby={showHelper ? helperId : undefined}
          className="min-w-0 flex-1 bg-transparent text-body-md text-text-primary outline-none placeholder:text-text-tertiary disabled:text-text-disabled disabled:placeholder:text-text-disabled"
          {...props}
        />
      </div>
      {showHelper && (
        <p
          id={helperId}
          className={cn(
            "text-label-sm",
            state === "error"
              ? "text-text-danger"
              : state === "disabled"
                ? "text-text-disabled"
                : "text-text-tertiary",
          )}
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
