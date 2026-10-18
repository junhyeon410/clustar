"use client";

import { useState } from "react";
import { IconButton } from "@/components/base/IconButton";
import { TagPicker, type TagPickerItem } from "@/components/composite/TagPicker";

const sampleItems: TagPickerItem[] = [
  { id: "dev", name: "개발", color: "violet", depth: 1 },
  { id: "frontend", name: "프론트엔드", color: "violet", depth: 2 },
  { id: "react", name: "React", color: "violet", depth: 3 },
  { id: "backend", name: "백엔드", color: "violet", depth: 2 },
  { id: "design", name: "디자인", color: "rose", depth: 1 },
  { id: "research", name: "리서치", color: "amber", depth: 1 },
];

// 카탈로그용. ＋를 눌러 열고, 4개를 고르면 limit 상태
export function TagPickerDemo({ initialSelected }: { initialSelected: string[] }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(sampleItems);
  const [selected, setSelected] = useState(initialSelected);

  return (
    <TagPicker
      open={open}
      onOpenChange={setOpen}
      items={items}
      selectedIds={selected}
      onToggle={(id) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))}
      onCreate={(name) => {
        const id = `new-${items.length}`;
        setItems((prev) => [...prev, { id, name, color: "sky", depth: 1 }]);
        setSelected((prev) => [...prev, id]);
      }}
    >
      <div className="flex items-center gap-8">
        <span className="text-label-md text-text-secondary">{selected.length}개 선택</span>
        <IconButton icon="plus" size="sm" aria-label="태그 추가" onClick={() => setOpen(true)} />
      </div>
    </TagPicker>
  );
}
