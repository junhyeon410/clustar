import type { Memo, OpenTab, User } from "@/lib/types";

// 피그마 ML-01 목록 기준 (최신순). 첨부 수는 ML-02 카드, m1 본문·첨부는 ME-01 기준
export const memos: Memo[] = [
  {
    id: "m1",
    title: "기획 경선 정리",
    body:
      "경선 방식은 2차까지 진행했다. 1차는 서류(기획서 2장), 2차는 10분 발표 + 질의응답.\n\n쟁점\n· 발표 시간이 짧아서 리서치 근거를 다 못 보여준 팀이 많았다\n· 심사 기준표가 늦게 공유돼서 팀마다 준비 방향이 달랐다\n· 디자인 완성도와 문제 정의 중 무엇을 더 볼지 합의가 없었다\n\n다음 기수에 바꿀 것\n· 심사 기준표를 공지와 함께 배포\n· 발표 12분으로 늘리고 질의응답 분리\n· 문제 정의 항목 비중을 따로 표기",
    tagIds: ["frontend", "research"],
    createdAt: "2026-10-08T21:40",
    updatedAt: "2026-10-08T23:10",
    attachments: [{ id: "m1-a1", name: "경선 심사표_v2.pdf", type: "file", size: "1.2MB" }],
  },
  {
    id: "m2",
    title: "회의록 10/06",
    body: "스프린트 1 범위 확정. 메모 작성, 태그 트리, AI 패널까지. 그래프는 스프린트 2로.",
    tagIds: ["dev"],
    createdAt: "2026-10-06T10:12",
    updatedAt: "2026-10-06T18:30",
    attachments: [{ id: "m2-a1", name: "스프린트1 범위.pdf", type: "file", size: "840KB" }, { id: "m2-a2", name: "회의 녹음 요약.txt", type: "file", size: "12KB" }],
  },
  {
    id: "m3",
    title: "기획 경선 회고",
    body: "심사 기준표가 늦게 공유돼서 팀마다 준비 방향이 달랐다. 다음엔 공지와 함께.",
    tagIds: ["dev"],
    createdAt: "2026-10-02T18:30",
    updatedAt: "2026-10-02T18:30",
    attachments: [],
  },
  {
    id: "m4",
    title: "6차 세미나",
    body: "accept/reject 반응만으로는 이득과 손실 중 무엇을 더 중요하게 봤는지 알기 어렵다.",
    tagIds: ["research"],
    createdAt: "2026-09-28T14:05",
    updatedAt: "2026-09-28T18:30",
    attachments: [],
  },
  {
    id: "m5",
    title: "사용자 인터뷰 3차 정리",
    body: "5명 중 4명이 태그를 처음 만들 때 단계를 헷갈렸다. 최상위와 하위 구분이 약함.",
    tagIds: ["research", "design"],
    createdAt: "2026-09-25T20:20",
    updatedAt: "2026-09-25T18:30",
    attachments: [{ id: "m5-a1", name: "이미지 1.png", type: "image", size: "2.4MB" }, { id: "m5-a2", name: "이미지 2.png", type: "image", size: "2.4MB" }, { id: "m5-a3", name: "이미지 3.png", type: "image", size: "2.4MB" }],
  },
  {
    id: "m6",
    title: "경쟁 서비스 분석",
    body: "노션, 옵시디언, 크래프트 비교. 셋 다 AI 요약은 문서 하나 단위라 여러 메모를 묶지 못함.",
    tagIds: ["design"],
    createdAt: "2026-09-20T11:45",
    updatedAt: "2026-09-20T18:30",
    attachments: [{ id: "m6-a1", name: "서비스 비교표.xlsx", type: "file", size: "96KB" }, { id: "m6-a2", name: "이미지 1.png", type: "image", size: "2.4MB" }, { id: "m6-a3", name: "이미지 2.png", type: "image", size: "2.4MB" }, { id: "m6-a4", name: "이미지 3.png", type: "image", size: "2.4MB" }, { id: "m6-a5", name: "이미지 4.png", type: "image", size: "2.4MB" }],
  },
  {
    id: "m7",
    title: "리서치 플랜",
    body: "다이어리 스터디 7일, 참가자 6명. 매일 저녁 메모 3개 이상 쓰고 태그 달기.",
    tagIds: ["research"],
    createdAt: "2026-09-18T09:30",
    updatedAt: "2026-09-18T18:30",
    attachments: [],
  },
  {
    id: "m8",
    title: "온보딩 아이디어",
    body: "첫 메모를 쓰기 전에 태그를 먼저 만들게 하면 이탈이 늘 수 있음. 나중에 붙이게.",
    tagIds: ["design"],
    createdAt: "2026-09-12T22:10",
    updatedAt: "2026-09-12T18:30",
    attachments: [{ id: "m8-a1", name: "이미지 1.png", type: "image", size: "2.4MB" }, { id: "m8-a2", name: "이미지 2.png", type: "image", size: "2.4MB" }],
  },
  {
    id: "m9",
    title: "태그 구조 메모",
    body: "태그는 3단계까지만. 최상위 색을 하위가 물려받게 하면 목록에서 한눈에 묶여 보인다.",
    tagIds: ["design"],
    createdAt: "2026-09-08T16:00",
    updatedAt: "2026-09-08T18:30",
    attachments: [],
  },
  {
    id: "m10",
    title: "회의록 10/02",
    body: "경선 결과 공유. 다음 스프린트는 메모 작성 화면부터 다시 다듬기로.",
    tagIds: ["dev"],
    createdAt: "2026-09-05T10:00",
    updatedAt: "2026-09-05T18:30",
    attachments: [],
  },
  {
    id: "m11",
    title: "회고",
    body: "잘한 점: 화면 목록을 먼저 정리해서 디자인과 개발이 같은 이름을 썼다. 아쉬운 점: 태그 규칙 확정이 늦었다.",
    tagIds: ["research"],
    createdAt: "2026-09-01T21:00",
    updatedAt: "2026-09-01T18:30",
    attachments: [],
  },
];

export const openTabs: OpenTab[] = [
  { memoId: "m1", title: "기획 경선 정리", isUnsaved: false },
  { memoId: "m4", title: "6차 세미나", isUnsaved: true },
  { memoId: "m7", title: "리서치 플랜", isUnsaved: false },
];

export const currentUser: User = { name: "유준현", role: "기획 · 관리자" };
