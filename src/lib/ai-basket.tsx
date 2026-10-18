"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MAX_MEMOS } from "@/components/ai/PromptInput";

// AI 패널에 담은 메모. 목록(선택 모드)과 AI 패널 입력창이 같은 상태를 본다 (AI-01)
type BasketMemo = { id: string; title: string };

type AiBasket = {
  memos: BasketMemo[];
  has: (id: string) => boolean;
  isFull: boolean;
  // 담겨 있으면 빼고, 없으면 담는다. 10개가 차면 더 담지 않는다
  toggle: (memo: BasketMemo) => void;
  remove: (id: string) => void;
  // 한 번에 바꾼다 (상태 미리보기 ?state=memo-limit용)
  replaceAll: (memos: BasketMemo[]) => void;
};

const AiBasketContext = createContext<AiBasket | null>(null);

export function AiBasketProvider({ children }: { children: ReactNode }) {
  const [memos, setMemos] = useState<BasketMemo[]>([]);

  const value: AiBasket = {
    memos,
    has: (id) => memos.some((memo) => memo.id === id),
    isFull: memos.length >= MAX_MEMOS,
    toggle: (memo) =>
      setMemos((prev) => {
        if (prev.some((m) => m.id === memo.id)) return prev.filter((m) => m.id !== memo.id);
        if (prev.length >= MAX_MEMOS) return prev;
        return [...prev, memo];
      }),
    remove: (id) => setMemos((prev) => prev.filter((memo) => memo.id !== id)),
    replaceAll: (next) => setMemos(next.slice(0, MAX_MEMOS)),
  };

  return <AiBasketContext.Provider value={value}>{children}</AiBasketContext.Provider>;
}

export function useAiBasket() {
  const basket = useContext(AiBasketContext);
  if (!basket) throw new Error("useAiBasket은 AiBasketProvider 안에서만 쓸 수 있다");
  return basket;
}
