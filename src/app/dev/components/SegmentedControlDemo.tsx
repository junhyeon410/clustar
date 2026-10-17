"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/base/SegmentedControl";

// 카탈로그용. 눌러서 선택이 바뀌는지 확인
export function SegmentedControlDemo({ items }: { items: { value: string; label: string }[] }) {
  const [value, setValue] = useState(items[0].value);

  return (
    <SegmentedControl
      items={items}
      value={value}
      onValueChange={setValue}
      aria-label="보기 전환"
      className={items.length === 2 ? "w-[220px]" : "w-[300px]"}
    />
  );
}
