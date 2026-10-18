"use client";

import { useState } from "react";
import { Button } from "@/components/base/Button";
import { Modal } from "@/components/feedback/Modal";

type Sample = {
  key: string;
  label: string;
  props: Omit<Parameters<typeof Modal>[0], "open" | "onOpenChange" | "onConfirm">;
};

const samples: Sample[] = [
  {
    key: "leave",
    label: "기본 · 닫기 있음",
    props: {
      title: "저장하지 않은 AI 결과가 있어요",
      description: "지금 나가면 이 결과는 사라져요. 저장해 두면 AI 기록에서 다시 볼 수 있어요.",
      hasClose: true,
      cancelLabel: "저장 안 하고 나가기",
      confirmLabel: "저장하고 나가기",
    },
  },
  {
    key: "delete",
    label: "위험(삭제)",
    props: {
      type: "danger",
      title: "메모를 삭제할까요?",
      description: "'기획 경선 정리'를 삭제하면 되돌릴 수 없어요.",
      confirmLabel: "삭제",
    },
  },
  {
    key: "single",
    label: "버튼 1개",
    props: {
      title: "업로드를 마칠 때까지 기다려 주세요",
      description: "올리는 중인 파일이 있어요. 끝나면 자동으로 저장돼요.",
      buttons: 1,
      confirmLabel: "확인",
    },
  },
];

// 카탈로그용. 눌러서 Modal 형태를 연다 (ESC·바깥 클릭 동작 확인)
export function ModalDemo() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="flex gap-8">
      {samples.map((sample) => (
        <div key={sample.key}>
          <Button label={sample.label} variant="secondary" hasIcon={false} onClick={() => setOpenKey(sample.key)} />
          <Modal
            {...sample.props}
            open={openKey === sample.key}
            onOpenChange={(open) => setOpenKey(open ? sample.key : null)}
            onConfirm={() => {}}
          />
        </div>
      ))}
    </div>
  );
}
