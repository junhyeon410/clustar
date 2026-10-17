import type { TagColor } from "@/components/base/TagChip";

// 태그는 3단계 트리. 색은 최상위 태그에만 있고 하위 태그는 상속한다 (기능 명세서)
export type Tag = {
  id: string;
  name: string;
  parentId: string | null;
  color: TagColor;
};

export type Memo = {
  id: string;
  title: string;
  body: string;
  tagIds: string[];
  updatedAt: string; // ISO 날짜
  fileCount: number;
  imageCount: number;
};

export type User = {
  name: string;
  role: string;
};

// 열려 있는 메모 탭 (IN-04)
export type OpenTab = {
  memoId: string;
  title: string;
  isUnsaved: boolean;
};
