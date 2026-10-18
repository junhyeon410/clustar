"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// 지금 편집기에 열린 메모. 탭 줄(active·저장 안 됨 점)과 AI 패널(추천 메모)이 함께 본다
export type ActiveMemo = {
  memoId: string | null; // null이면 아직 저장 안 된 새 메모
  title: string;
  tagIds: string[];
  isUnsaved: boolean;
};

const ActiveMemoContext = createContext<{
  activeMemo: ActiveMemo | null;
  setActiveMemo: (memo: ActiveMemo | null) => void;
}>({ activeMemo: null, setActiveMemo: () => {} });

export function ActiveMemoProvider({ children }: { children: ReactNode }) {
  const [activeMemo, setActiveMemo] = useState<ActiveMemo | null>(null);
  return (
    <ActiveMemoContext.Provider value={{ activeMemo, setActiveMemo }}>{children}</ActiveMemoContext.Provider>
  );
}

export function useActiveMemo() {
  return useContext(ActiveMemoContext);
}
