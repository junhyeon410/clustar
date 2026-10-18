import type { ReactNode } from "react";
import { cva } from "class-variance-authority";
import { IconButton } from "@/components/base/IconButton";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

// 피그마 InlineBanner (396:5125). 화면 안에 머무르는 안내. 폭은 부모에 맞춘다
const bannerVariants = cva("flex items-start gap-8 rounded-md p-12", {
  variants: {
    type: {
      info: "bg-bg-brand-subtle",
      warning: "bg-bg-warning-subtle",
      error: "bg-bg-danger-subtle",
    },
  },
});

const icons: Record<BannerType, { name: IconName; className: string }> = {
  info: { name: "info", className: "text-icon-brand" },
  warning: { name: "warning", className: "text-icon-warning" },
  error: { name: "error", className: "text-icon-danger" },
};

type BannerType = "info" | "warning" | "error";

type InlineBannerProps = {
  type?: BannerType;
  isClosable?: boolean;
  onClose?: () => void;
  children: ReactNode;
  className?: string;
};

export function InlineBanner({
  type = "info",
  isClosable = false,
  onClose,
  children,
  className,
}: InlineBannerProps) {
  const icon = icons[type];

  return (
    <div role={type === "error" ? "alert" : "status"} className={cn(bannerVariants({ type }), className)}>
      <Icon name={icon.name} size={16} className={icon.className} />
      <p className="min-w-0 flex-1 text-label-md text-text-primary">{children}</p>
      {isClosable && <IconButton icon="close" size="sm" aria-label="안내 닫기" onClick={onClose} />}
    </div>
  );
}
