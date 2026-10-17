import { Avatar as AvatarPrimitive } from "radix-ui";
import { cva } from "class-variance-authority";
import { IconUser } from "@/components/icons/IconUser";
import { cn } from "@/lib/utils";

// 피그마 Avatar (384:40190). image는 사진을 못 불러오면 사람 아이콘을 보여준다
const avatarVariants = cva(
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
  {
    variants: {
      type: {
        initial: "bg-bg-brand-subtle text-text-brand",
        image: "bg-bg-muted text-icon-secondary",
      },
      size: {
        // 피그마 sm 글자는 12 SemiBold인데 맞는 텍스트 스타일이 없어 label/sm(12 Medium)으로 맞췄다
        sm: "size-24 text-label-sm",
        md: "size-32 text-title-sm",
      },
    },
  },
);

type AvatarProps = {
  initial?: string;
  type?: "initial" | "image";
  size?: "sm" | "md";
  src?: string;
  className?: string;
};

export function Avatar({ initial, type = "initial", size = "sm", src, className }: AvatarProps) {
  return (
    <AvatarPrimitive.Root className={cn(avatarVariants({ type, size }), className)}>
      {type === "initial" ? (
        initial
      ) : (
        <>
          {src && <AvatarPrimitive.Image src={src} alt="" className="size-full object-cover" />}
          <AvatarPrimitive.Fallback>
            <IconUser size={size === "sm" ? 16 : 20} />
          </AvatarPrimitive.Fallback>
        </>
      )}
    </AvatarPrimitive.Root>
  );
}
