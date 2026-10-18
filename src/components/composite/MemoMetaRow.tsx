import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons/Icon";

// 피그마 MemoMetaRow (388:4879). 메모 작성·상세 화면의 속성 줄. 왼쪽 이름 88 고정 + 값.
// text: 생성일 등 글자 값, tags: 태그 칩 + 추가 버튼(children으로 받는다).
// 이름과 아이콘은 피그마에서 인스턴스마다 바꾸는 값이라 label·icon으로 받는다
type MemoMetaRowProps = {
  type?: "text" | "tags";
  label: string;
  icon: IconName;
  value?: string;
  children?: ReactNode;
};

export function MemoMetaRow({ type = "text", label, icon, value, children }: MemoMetaRowProps) {
  return (
    <div className="flex items-center gap-16">
      <span className="flex h-20 w-[88px] shrink-0 items-center gap-6 text-label-md text-text-secondary">
        <Icon name={icon} size={16} className="text-icon-secondary" />
        {label}
      </span>
      {type === "text" ? (
        <span className="text-body-md text-text-primary">{value}</span>
      ) : (
        <div className="flex flex-wrap items-center gap-4">{children}</div>
      )}
    </div>
  );
}
