import type { ReactNode } from "react";
import { Toaster } from "@/components/feedback/Toast";
import { ActiveMemoProvider } from "@/lib/active-memo";
import { AiBasketProvider } from "@/lib/ai-basket";
import { MemoDragProvider } from "@/lib/memo-drag";
import { ShellUiProvider } from "@/lib/shell-ui";
import { TagsProvider } from "@/lib/tags-store";
import type { Tag } from "@/lib/types";

// 앱 틀이 함께 쓰는 상태 (태그, 담은 메모, 편집 중인 메모, 접힘, 드래그) + 토스트
export function AppProviders({ tags, children }: { tags: Tag[]; children: ReactNode }) {
  return (
    <TagsProvider initialTags={tags}>
      <AiBasketProvider>
        <ActiveMemoProvider>
          <ShellUiProvider>
            <MemoDragProvider>{children}</MemoDragProvider>
          </ShellUiProvider>
        </ActiveMemoProvider>
        <Toaster />
      </AiBasketProvider>
    </TagsProvider>
  );
}
