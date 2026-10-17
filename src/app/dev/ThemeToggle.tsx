"use client";

import { useState } from "react";

// 개발용 카탈로그 전용. <html class="dark">를 켜고 끈다
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  function toggle() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-md border border-border-default px-12 py-6 text-label-md text-text-primary hover:bg-bg-hover"
    >
      {isDark ? "라이트로 보기" : "다크로 보기"}
    </button>
  );
}
