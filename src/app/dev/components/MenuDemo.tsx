"use client";

import { IconButton } from "@/components/base/IconButton";
import { Menu, MenuItem, MenuSeparator } from "@/components/composite/Menu";

// 카탈로그용. ⋯을 눌러 메뉴를 열고, 마우스·화살표 키로 hover(highlight) 확인
export function MenuDemo() {
  return (
    <Menu align="start" trigger={<IconButton icon="more" size="sm" aria-label="메뉴 열기" />}>
      <MenuItem label="최근 7일" icon="calendar" isChecked />
      <MenuItem label="최근 30일" icon="calendar" />
      <MenuItem label="아이콘 없음" hasIcon={false} />
      <MenuItem label="비활성 항목" icon="clock" state="disabled" />
      <MenuSeparator />
      <MenuItem label="메모 삭제" icon="trash" type="danger" />
    </Menu>
  );
}
