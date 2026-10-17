import type { Memo, OpenTab, User } from "@/lib/types";

// 피그마 ML-01 목록 기준 (최신순). 첨부·이미지 수는 ML-02 카드 기준
export const memos: Memo[] = [
  {
    id: "m1",
    title: "기획 경선 정리",
    body: "경선 방식은 2차까지 진행했다. 1차는 서류(기획서 2장), 2차는 10분 발표 + 질의응답.",
    tagIds: ["frontend", "research"],
    updatedAt: "2026-10-08",
    fileCount: 1,
    imageCount: 0,
  },
  {
    id: "m2",
    title: "회의록 10/06",
    body: "스프린트 1 범위 확정. 메모 작성, 태그 트리, AI 패널까지. 그래프는 스프린트 2로.",
    tagIds: ["dev"],
    updatedAt: "2026-10-06",
    fileCount: 2,
    imageCount: 0,
  },
  {
    id: "m3",
    title: "기획 경선 회고",
    body: "심사 기준표가 늦게 공유돼서 팀마다 준비 방향이 달랐다. 다음엔 공지와 함께.",
    tagIds: ["dev"],
    updatedAt: "2026-10-02",
    fileCount: 0,
    imageCount: 0,
  },
  {
    id: "m4",
    title: "6차 세미나",
    body: "accept/reject 반응만으로는 이득과 손실 중 무엇을 더 중요하게 봤는지 알기 어렵다.",
    tagIds: ["research"],
    updatedAt: "2026-09-28",
    fileCount: 0,
    imageCount: 0,
  },
  {
    id: "m5",
    title: "사용자 인터뷰 3차 정리",
    body: "5명 중 4명이 태그를 처음 만들 때 단계를 헷갈렸다. 최상위와 하위 구분이 약함.",
    tagIds: ["research", "design"],
    updatedAt: "2026-09-25",
    fileCount: 0,
    imageCount: 3,
  },
  {
    id: "m6",
    title: "경쟁 서비스 분석",
    body: "노션, 옵시디언, 크래프트 비교. 셋 다 AI 요약은 문서 하나 단위라 여러 메모를 묶지 못함.",
    tagIds: ["design"],
    updatedAt: "2026-09-20",
    fileCount: 1,
    imageCount: 4,
  },
  {
    id: "m7",
    title: "리서치 플랜",
    body: "다이어리 스터디 7일, 참가자 6명. 매일 저녁 메모 3개 이상 쓰고 태그 달기.",
    tagIds: ["research"],
    updatedAt: "2026-09-18",
    fileCount: 0,
    imageCount: 0,
  },
  {
    id: "m8",
    title: "온보딩 아이디어",
    body: "첫 메모를 쓰기 전에 태그를 먼저 만들게 하면 이탈이 늘 수 있음. 나중에 붙이게.",
    tagIds: ["design"],
    updatedAt: "2026-09-12",
    fileCount: 0,
    imageCount: 2,
  },
];

export const openTabs: OpenTab[] = [
  { memoId: "m1", title: "기획 경선 정리", isUnsaved: false },
  { memoId: "m4", title: "6차 세미나", isUnsaved: true },
  { memoId: "m7", title: "리서치 플랜", isUnsaved: false },
];

export const currentUser: User = { name: "유준현", role: "기획 · 관리자" };
