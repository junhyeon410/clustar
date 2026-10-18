"use client";

import { useState, type ReactNode } from "react";
import { Popover } from "radix-ui";
import { Checkbox } from "@/components/base/Checkbox";
import { Divider } from "@/components/base/Divider";
import type { TagColor } from "@/components/base/TagChip";
import { TextField } from "@/components/base/TextField";
import { IconPlus } from "@/components/icons/IconPlus";
import { IconWarning } from "@/components/icons/IconWarning";
import { cn } from "@/lib/utils";

const MAX_TAGS = 4;

// 클래스 이름을 조립하면 Tailwind가 못 찾으므로 그대로 적는다
const dotColors: Record<TagColor, string> = {
  default: "bg-tag-default-dot",
  rose: "bg-tag-rose-dot",
  orange: "bg-tag-orange-dot",
  amber: "bg-tag-amber-dot",
  lime: "bg-tag-lime-dot",
  green: "bg-tag-green-dot",
  teal: "bg-tag-teal-dot",
  cyan: "bg-tag-cyan-dot",
  sky: "bg-tag-sky-dot",
  violet: "bg-tag-violet-dot",
  magenta: "bg-tag-magenta-dot",
};

const indents = { 1: "pl-8", 2: "pl-24", 3: "pl-40" } as const;

// 피그마 TagPickerRow (393:4978). 단계마다 16씩 들여쓴다. disabled는 4개 제한에 걸린 미선택 행
type TagPickerRowProps = {
  label: string;
  color: TagColor;
  depth: 1 | 2 | 3;
  checked: boolean;
  state?: "default" | "disabled";
  onCheckedChange?: () => void;
};

export function TagPickerRow({ label, color, depth, checked, state = "default", onCheckedChange }: TagPickerRowProps) {
  const isDisabled = state === "disabled";
  return (
    <label className={cn("flex h-36 items-center gap-8 rounded-md pr-8", indents[depth], !isDisabled && "hover:bg-bg-hover")}>
      <Checkbox
        checked={checked ? "on" : "off"}
        state={isDisabled ? "disabled" : "default"}
        onCheckedChange={onCheckedChange}
        aria-label={label}
      />
      <span className={cn("size-8 shrink-0 rounded-full", dotColors[color], isDisabled && "opacity-40")} />
      <span className={cn("min-w-0 flex-1 truncate text-label-md", isDisabled ? "text-text-disabled" : "text-text-primary")}>
        {label}
      </span>
    </label>
  );
}

// 피그마 TagPickerCreateRow (393:4979). 검색어와 같은 태그가 없을 때 목록 맨 아래에 붙는다
export function TagPickerCreateRow({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-36 items-center gap-8 rounded-md px-8 text-left text-label-md text-text-brand hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-border-focus"
    >
      <IconPlus size={16} className="text-icon-brand" />
      <span className="min-w-0 flex-1 truncate">&apos;{label}&apos; 새 태그 만들기</span>
    </button>
  );
}

export type TagPickerItem = { id: string; name: string; color: TagColor; depth: 1 | 2 | 3 };

// 피그마 TagPicker (393:5077). 검색 → 목록(상위/하위) → 새 태그 만들기 순.
// 4개를 채우면 state=limit: 선택 안 된 행은 disabled, 하단에 이유를 적은 안내 (조용히 막지 않는다).
// children은 팝오버가 붙을 자리(태그 줄)
type TagPickerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // 트리 순서대로 편 목록
  items: TagPickerItem[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  onCreate: (name: string) => void;
  children: ReactNode;
};

export function TagPicker({ open, onOpenChange, items, selectedIds, onToggle, onCreate, children }: TagPickerProps) {
  const [query, setQuery] = useState("");
  const isLimit = selectedIds.length >= MAX_TAGS;
  const trimmed = query.trim();
  const visible = trimmed ? items.filter((item) => item.name.includes(trimmed)) : items;
  const canCreate = trimmed.length > 0 && !items.some((item) => item.name === trimmed) && !isLimit;

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setQuery("");
      }}
    >
      <Popover.Anchor asChild>{children}</Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={8}
          aria-label="태그 고르기"
          className="z-10 flex w-[280px] flex-col gap-4 rounded-lg border border-border-subtle bg-bg-elevated p-8 shadow-floating"
        >
          <TextField
            variant="search"
            placeholder="태그 검색 또는 만들기"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="태그 검색"
          />
          <div className="flex flex-col gap-2">
            {visible.map((item) => {
              const checked = selectedIds.includes(item.id);
              return (
                <TagPickerRow
                  key={item.id}
                  label={item.name}
                  color={item.color}
                  depth={trimmed ? 1 : item.depth}
                  checked={checked}
                  state={isLimit && !checked ? "disabled" : "default"}
                  onCheckedChange={() => onToggle(item.id)}
                />
              );
            })}
          </div>
          <div className="py-4">
            <Divider />
          </div>
          {isLimit ? (
            <p className="flex items-center gap-8 rounded-md bg-bg-warning-subtle p-8 text-label-sm text-text-warning">
              <IconWarning size={16} className="shrink-0 text-icon-warning" />
              태그는 4개까지 달 수 있어요. 하나를 빼고 골라 주세요.
            </p>
          ) : (
            <>
              {canCreate && (
                <TagPickerCreateRow
                  label={trimmed}
                  onClick={() => {
                    onCreate(trimmed);
                    setQuery("");
                  }}
                />
              )}
              <p className="px-8 py-4 text-label-sm text-text-tertiary">
                {selectedIds.length} / {MAX_TAGS}개 선택
              </p>
            </>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
