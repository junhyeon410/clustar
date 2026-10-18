"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// 개발용 카탈로그 전용. 카탈로그 페이지끼리 오가는 링크
const links = [
  { href: "/dev/tokens", label: "토큰" },
  { href: "/dev/components", label: "컴포넌트" },
  { href: "/dev/lnb", label: "LNB 시안 1" },
  { href: "/dev/lnb-2", label: "LNB 시안 2" },
];

export function DevNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "rounded-md px-12 py-6 text-label-md text-text-secondary hover:bg-bg-hover",
            pathname === link.href && "bg-bg-muted text-text-primary",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
