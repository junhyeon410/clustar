"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// 앱 틀의 접힘 상태 (피그마 sidebar-collapsed · ai-panel-collapsed · all-collapsed)
type ShellUi = {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  isAiPanelOpen: boolean;
  setIsAiPanelOpen: (open: boolean) => void;
};

const ShellUiContext = createContext<ShellUi | null>(null);

export function ShellUiProvider({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(true);

  return (
    <ShellUiContext.Provider
      value={{
        isSidebarOpen,
        toggleSidebar: () => setIsSidebarOpen((prev) => !prev),
        isAiPanelOpen,
        setIsAiPanelOpen,
      }}
    >
      {children}
    </ShellUiContext.Provider>
  );
}

export function useShellUi() {
  const ui = useContext(ShellUiContext);
  if (!ui) throw new Error("useShellUi는 ShellUiProvider 안에서만 쓸 수 있다");
  return ui;
}
