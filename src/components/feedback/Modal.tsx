"use client";

import { AlertDialog, Dialog } from "radix-ui";
import { Button } from "@/components/base/Button";
import { IconButton } from "@/components/base/IconButton";

// 피그마 Modal (396:5042). 확인이 필요한 순간에만 쓰는 창. 버튼은 [취소][주 동작], 주 동작이 오른쪽.
// danger는 되돌릴 수 없는 삭제에만 → Radix AlertDialog (바깥을 눌러도 닫히지 않는다).
// hasClose: X는 "아무것도 하지 않고 머무르기" = ESC·스크림 클릭과 같다 → Radix Dialog
type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  type?: "default" | "danger";
  hasClose?: boolean;
  buttons?: 1 | 2;
  cancelLabel?: string;
  confirmLabel: string;
  onCancel?: () => void;
  onConfirm: () => void;
};

const overlayClass = "fixed inset-0 z-20 bg-bg-overlay";
const contentClass =
  "fixed top-1/2 left-1/2 z-20 flex w-[400px] -translate-x-1/2 -translate-y-1/2 flex-col gap-16 rounded-xl bg-bg-elevated p-24 shadow-modal focus:outline-none";

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  type = "default",
  hasClose = false,
  buttons = 2,
  cancelLabel = "취소",
  confirmLabel,
  onCancel,
  onConfirm,
}: ModalProps) {
  const actions = (
    <div className="flex justify-end gap-8">
      {buttons === 2 && (
        <Button
          label={cancelLabel}
          variant="secondary"
          size="md"
          hasIcon={false}
          onClick={() => {
            onCancel?.();
            onOpenChange(false);
          }}
        />
      )}
      <Button
        label={confirmLabel}
        variant={type === "danger" ? "danger" : "primary"}
        size="md"
        hasIcon={false}
        onClick={() => {
          onConfirm();
          onOpenChange(false);
        }}
      />
    </div>
  );

  if (type === "danger") {
    return (
      <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
        <AlertDialog.Portal>
          <AlertDialog.Overlay className={overlayClass} />
          <AlertDialog.Content className={contentClass}>
            <div className="flex flex-col gap-8">
              <AlertDialog.Title className="text-title-sm text-text-primary">{title}</AlertDialog.Title>
              <AlertDialog.Description className="text-body-md text-text-secondary">
                {description}
              </AlertDialog.Description>
            </div>
            {actions}
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={overlayClass} />
        <Dialog.Content className={contentClass}>
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-8">
              <Dialog.Title className="min-w-0 flex-1 text-title-sm text-text-primary">{title}</Dialog.Title>
              {hasClose && (
                <Dialog.Close asChild>
                  <IconButton icon="close" size="sm" aria-label="닫기" />
                </Dialog.Close>
              )}
            </div>
            <Dialog.Description className="text-body-md text-text-secondary">{description}</Dialog.Description>
          </div>
          {actions}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
