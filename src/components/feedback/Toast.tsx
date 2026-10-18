"use client";

import { Toaster as SonnerToaster, toast } from "sonner";
import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

const typeIcons: Record<ToastType, IconName> = {
  info: "info",
  success: "success",
  error: "error",
};

type ToastType = "info" | "success" | "error";

// 피그마 Toast (396:5085). 색 대신 아이콘 모양으로 type을 구분한다
type ToastProps = {
  type?: ToastType;
  label: string;
  hasAction?: boolean;
  // 실패는 "다시 시도", 정보·성공은 "실행 취소" (피그마 기본값)
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function Toast({
  type = "info",
  label,
  hasAction = false,
  actionLabel = type === "error" ? "다시 시도" : "실행 취소",
  onAction,
  className,
}: ToastProps) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cn(
        "flex items-center gap-12 rounded-md bg-bg-inverse px-16 py-12 shadow-floating",
        className,
      )}
    >
      <Icon name={typeIcons[type]} size={20} className="text-icon-inverse" />
      <span className="whitespace-nowrap text-label-md text-text-inverse">{label}</span>
      {hasAction && (
        <button
          type="button"
          onClick={onAction}
          className="whitespace-nowrap rounded-sm text-label-md text-text-inverse underline focus-visible:outline-2 focus-visible:outline-border-focus"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// 토스트를 띄운다. 4초 뒤 사라지고, action이 있으면 6초 (피그마 설명)
export function showToast({
  type = "info",
  label,
  action,
}: {
  type?: ToastType;
  label: string;
  action?: { label?: string; onClick: () => void };
}) {
  toast.custom(
    (id) => (
      <Toast
        type={type}
        label={label}
        hasAction={Boolean(action)}
        actionLabel={action?.label}
        onAction={() => {
          action?.onClick();
          toast.dismiss(id);
        }}
      />
    ),
    { duration: action ? 6000 : 4000 },
  );
}

// 화면 아래 가운데에 토스트를 쌓는 자리. 피그마 drop-done 기준 아래에서 32
export function Toaster() {
  // sonner의 토스트 자리(폭 고정) 안에서 내용 폭만큼인 우리 Toast를 가운데에 놓는다
  return (
    <SonnerToaster
      position="bottom-center"
      offset={32}
      toastOptions={{ unstyled: true, className: "flex w-full justify-center" }}
    />
  );
}
