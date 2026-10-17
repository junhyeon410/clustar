import { AppShell } from "@/components/layout/AppShell";
import { getCurrentUser, getMemos, getOpenTabs, getTagCounts, getTags } from "@/lib/data/memos";

export default function AppLayout({ children }: LayoutProps<"/">) {
  const tags = getTags();

  return (
    <AppShell
      tags={tags}
      tagCounts={getTagCounts(getMemos(), tags)}
      user={getCurrentUser()}
      initialTabs={getOpenTabs()}
    >
      {children}
    </AppShell>
  );
}
