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
  createdAt: string; // ISO 일시
  updatedAt: string; // ISO 일시
  attachments: Attachment[];
};

// 첨부 파일 (IN-05 이미지, IN-06 파일)
export type Attachment = {
  id: string;
  name: string;
  type: "image" | "file";
  size: string; // 표시용 ("1.2MB")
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
