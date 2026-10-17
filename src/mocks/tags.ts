import type { Tag } from "@/lib/types";

// 피그마 ML-01 태그 트리 기준. 하위 태그의 color는 최상위와 같게 둔다
export const tags: Tag[] = [
  { id: "dev", name: "개발", parentId: null, color: "violet" },
  { id: "frontend", name: "프론트엔드", parentId: "dev", color: "violet" },
  { id: "react", name: "React", parentId: "frontend", color: "violet" },
  { id: "backend", name: "백엔드", parentId: "dev", color: "violet" },
  { id: "design", name: "디자인", parentId: null, color: "rose" },
  { id: "ui", name: "UI", parentId: "design", color: "rose" },
  { id: "research", name: "리서치", parentId: null, color: "amber" },
  { id: "interview", name: "인터뷰", parentId: "research", color: "amber" },
  { id: "uncategorized", name: "미분류", parentId: null, color: "default" },
];
