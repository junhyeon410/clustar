// 개발용 컴포넌트 카탈로그 (화면 ID 없음)
import type { ReactNode } from "react";
import { Avatar } from "@/components/base/Avatar";
import { Button } from "@/components/base/Button";
import { CountBadge } from "@/components/base/CountBadge";
import { Divider } from "@/components/base/Divider";
import { IconButton } from "@/components/base/IconButton";
import { TagChip, tagColors } from "@/components/base/TagChip";
import { TextField } from "@/components/base/TextField";
import { Checkbox } from "@/components/base/Checkbox";
import { AttachmentItem } from "@/components/composite/AttachmentItem";
import { MemoCard } from "@/components/composite/MemoCard";
import { MemoMetaRow } from "@/components/composite/MemoMetaRow";
import { SaveStatus } from "@/components/composite/SaveStatus";
import { RecommendationDemo } from "./RecommendationDemo";
import { MenuDemo } from "./MenuDemo";
import { ModalDemo } from "./ModalDemo";
import { TagPickerDemo } from "./TagPickerDemo";
import { MemoListItem } from "@/components/composite/MemoListItem";
import { MemoTab } from "@/components/composite/MemoTab";
import { RailItem } from "@/components/composite/RailItem";
import { TagTreeItem } from "@/components/composite/TagTreeItem";
import { AiDropZone } from "@/components/ai/AiDropZone";
import { MemoChip } from "@/components/ai/MemoChip";
import { AiResultCard } from "@/components/ai/AiResultCard";
import { InlineBanner } from "@/components/feedback/InlineBanner";
import { Skeleton } from "@/components/feedback/Skeleton";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Toast } from "@/components/feedback/Toast";
import { PromptInputDemo } from "./PromptInputDemo";
import { SegmentedControlDemo } from "./SegmentedControlDemo";
import { Icon, iconNames } from "@/components/icons/Icon";
import { DevNav } from "../DevNav";
import { ThemeToggle } from "../ThemeToggle";

const buttonVariants = ["primary", "secondary", "ghost", "danger"] as const;
const buttonStates = ["default", "disabled", "loading"] as const;
const iconButtonVariants = ["ghost", "subtle"] as const;
const iconButtonSizes = ["sm", "md", "lg"] as const;
const iconButtonStates = ["default", "selected", "disabled"] as const;

const iconSizes = [24, 20, 16] as const;

// 부모 색을 따라가는지 확인용
const iconColors: { name: string; className: string }[] = [
  { name: "icon/primary", className: "text-icon-primary" },
  { name: "icon/secondary", className: "text-icon-secondary" },
  { name: "icon/disabled", className: "text-icon-disabled" },
  { name: "icon/brand", className: "text-icon-brand" },
  { name: "icon/danger", className: "text-icon-danger" },
  { name: "icon/warning", className: "text-icon-warning" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-16">
      <h2 className="text-title-lg text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-bg-canvas text-text-primary">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-48 px-32 py-40">
        <header className="flex items-center justify-between">
          <h1 className="text-title-xl">컴포넌트</h1>
          <div className="flex items-center gap-12">
            <DevNav />
            <ThemeToggle />
          </div>
        </header>

        <Section title="Button">
          <p className="text-body-md text-text-secondary">
            hover·pressed는 마우스로, 포커스 링은 Tab으로 확인
          </p>
          <div className="grid grid-cols-[96px_repeat(4,1fr)] items-center gap-x-16 gap-y-12">
            <span />
            {[...buttonStates, "아이콘 없음"].map((state) => (
              <span key={state} className="text-label-sm text-text-tertiary">
                {state}
              </span>
            ))}
            {buttonVariants.flatMap((variant) =>
              (["sm", "md"] as const).map((size) => (
                <div key={`${variant}-${size}`} className="contents">
                  <span className="text-label-sm text-text-tertiary">
                    {variant} / {size}
                  </span>
                  {buttonStates.map((state) => (
                    <div key={state}>
                      <Button label="버튼" variant={variant} size={size} state={state} />
                    </div>
                  ))}
                  <div>
                    <Button label="버튼" variant={variant} size={size} hasIcon={false} />
                  </div>
                </div>
              )),
            )}
          </div>
        </Section>

        <Section title="IconButton">
          <div className="grid grid-cols-[96px_repeat(3,1fr)] items-center gap-x-16 gap-y-12">
            <span />
            {iconButtonStates.map((state) => (
              <span key={state} className="text-label-sm text-text-tertiary">
                {state}
              </span>
            ))}
            {iconButtonVariants.flatMap((variant) =>
              iconButtonSizes.map((size) => (
                <div key={`${variant}-${size}`} className="contents">
                  <span className="text-label-sm text-text-tertiary">
                    {variant} / {size}
                  </span>
                  {iconButtonStates.map((state) => (
                    <div key={state}>
                      <IconButton
                        icon="more"
                        aria-label="더보기"
                        variant={variant}
                        size={size}
                        state={state}
                      />
                    </div>
                  ))}
                </div>
              )),
            )}
          </div>
        </Section>

        <Section title="TextField">
          <p className="text-body-md text-text-secondary">
            hover·focus는 직접, filled는 입력해서 확인
          </p>
          <div className="grid grid-cols-[96px_repeat(3,1fr)] items-start gap-x-16 gap-y-16">
            <span />
            {(["default", "error", "disabled"] as const).map((state) => (
              <span key={state} className="text-label-sm text-text-tertiary">
                {state}
              </span>
            ))}
            {(["default", "search"] as const).flatMap((variant) =>
              [false, true].map((isFilled) => (
                <div key={`${variant}-${isFilled}`} className="contents">
                  <span className="text-label-sm text-text-tertiary">
                    {variant} / {isFilled ? "filled" : "empty"}
                  </span>
                  {(["default", "error", "disabled"] as const).map((state) => (
                    <TextField
                      key={state}
                      variant={variant}
                      state={state}
                      placeholder="내용을 입력하세요"
                      defaultValue={isFilled ? "입력한 내용" : undefined}
                      hasHelper
                      helperText="도움말"
                    />
                  ))}
                </div>
              )),
            )}
          </div>
        </Section>

        <Section title="SegmentedControl">
          <div className="flex flex-col gap-12">
            <SegmentedControlDemo
              items={[
                { value: "tag", label: "태그" },
                { value: "memo", label: "메모" },
              ]}
            />
            <SegmentedControlDemo
              items={[
                { value: "all", label: "전체" },
                { value: "tag", label: "태그" },
                { value: "folder", label: "폴더" },
              ]}
            />
          </div>
        </Section>

        <Section title="TagChip">
          <p className="text-body-md text-text-secondary">hover는 마우스로 확인</p>
          <div className="grid w-fit grid-cols-2 gap-x-48 gap-y-8">
            {tagColors.map((color) => (
              <div key={color} className="contents">
                <div className="flex items-center gap-8">
                  <TagChip label={color} color={color} size="sm" />
                  <TagChip label="태그" color={color} size="sm" isRemovable />
                </div>
                <div className="flex items-center gap-8">
                  <TagChip label={color} color={color} size="md" />
                  <TagChip label="태그" color={color} size="md" isRemovable />
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="CountBadge · Avatar · Divider">
          <div className="flex items-center gap-24">
            <CountBadge count={3} />
            <CountBadge count={12} />
            <CountBadge count={120} />
            <CountBadge count={3} variant="brand" />
            <CountBadge count={120} variant="brand" />
            <Divider direction="vertical" />
            <Avatar initial="J" size="sm" />
            <Avatar initial="J" size="md" />
            <Avatar type="image" size="sm" />
            <Avatar type="image" size="md" />
          </div>
          <Divider />
        </Section>

        <Section title="RailItem">
          <div className="flex gap-16">
            <RailItem href="#" icon="memo-all" label="모든 메모" />
            <RailItem href="#" icon="memo-all" label="모든 메모" state="selected" />
          </div>
        </Section>

        <Section title="MemoTab">
          <div className="grid w-fit grid-cols-2 gap-x-24 gap-y-12">
            {(["active", "inactive"] as const).flatMap((state) =>
              [false, true].map((isUnsaved) => (
                <MemoTab key={`${state}-${isUnsaved}`} label="새로운 메모" state={state} isUnsaved={isUnsaved} />
              )),
            )}
          </div>
        </Section>

        <Section title="TagTreeItem">
          <div className="grid grid-cols-3 gap-x-16 gap-y-4">
            {(["expanded", "collapsed", "leaf"] as const).flatMap((expansion) =>
              ([1, 2, 3] as const).map((depth) => (
                <div key={`${expansion}-${depth}`} className="contents">
                  {(["default", "selected"] as const).map((state) => (
                    <TagTreeItem
                      key={state}
                      label="태그 이름"
                      color="violet"
                      depth={depth}
                      expansion={expansion}
                      count={10}
                      state={state}
                    />
                  ))}
                  <TagTreeItem label="개수 없음" depth={depth} expansion={expansion} hasCount={false} />
                </div>
              )),
            )}
          </div>
        </Section>

        <Section title="MemoListItem">
          <div className="grid grid-cols-2 gap-16">
            {[false, true].flatMap((hasThumbnail) =>
              (["default", "selected"] as const).map((state) => (
                <MemoListItem
                  key={`${hasThumbnail}-${state}`}
                  title="메모 제목"
                  preview="메모 본문 첫 부분이 두 줄까지 보이고, 넘치면 말줄임으로 잘린다. 검색 결과에서는 일치한 부분이 강조된다."
                  date="12.08"
                  tags={[
                    { label: "태그", color: "sky" },
                    { label: "태그2", color: "default" },
                  ]}
                  hasThumbnail={hasThumbnail}
                  state={state}
                />
              )),
            )}
            <MemoListItem preview={"제목 없는 메모는 첫 줄이 제목\n두 번째 줄부터 미리보기"} date="12.08" />
            {(["default", "selected", "disabled"] as const).map((state) => (
              <MemoListItem
                key={`select-${state}`}
                title={`선택 모드 / ${state}`}
                preview="메모 본문 첫 부분이 두 줄까지 보이고, 넘치면 말줄임으로 잘린다."
                date="12.08"
                tags={[{ label: "태그", color: "sky" }]}
                hasThumbnail={state === "selected"}
                isSelectMode
                state={state}
              />
            ))}
          </div>
        </Section>

        <Section title="MemoCard">
          <p className="text-body-md text-text-secondary">
            hover는 마우스로 확인. dragging·placeholder는 드래그를 붙일 때 추가
          </p>
          <div className="grid grid-cols-2 gap-12 bg-bg-subtle p-12">
            {[false, true].flatMap((isSelectMode) =>
              (["default", "selected"] as const).map((state) => (
                <MemoCard
                  key={`${isSelectMode}-${state}`}
                  title={isSelectMode ? `선택 모드 / ${state}` : `메모 제목 / ${state}`}
                  preview="메모 본문 첫 부분이 두 줄까지 보이고, 넘치면 말줄임으로 잘린다. 카드 높이를 맞추려고 항상 두 줄 자리를 차지한다."
                  date="10.08"
                  tags={[
                    { label: "태그", color: "violet" },
                    { label: "태그2", color: "amber" },
                  ]}
                  files={1}
                  images={0}
                  isSelectMode={isSelectMode}
                  state={state}
                />
              )),
            )}
            <MemoCard preview="미리보기가 한 줄이어도 두 줄 자리를 차지" date="10.08" files={0} images={2} />
            <MemoCard title="placeholder (끄는 동안 원래 자리)" preview="내용은 투명" date="10.08" files={0} images={0} state="placeholder" />
            <MemoCard
              title="dragging (끌고 있는 카드)"
              preview="드래그 오버레이에서는 약 3° 기울인다"
              date="10.06"
              tags={[{ label: "개발", color: "violet" }]}
              files={2}
              images={0}
              state="dragging"
              className="rotate-3"
            />
            <MemoCard
              title="선택 모드 / disabled (10개 참)"
              preview="체크박스만 비활성"
              date="10.08"
              files={0}
              images={0}
              isSelectMode
              state="disabled"
            />
          </div>
        </Section>

        <Section title="AiDropZone">
          <div className="grid grid-cols-4 gap-12">
            {(["ready", "over", "duplicate", "full"] as const).map((state) => (
              <AiDropZone key={state} state={state} count={2} max={10} className="h-[240px]" />
            ))}
          </div>
        </Section>

        <Section title="AiRecommendationSection">
          <p className="text-body-md text-text-secondary">
            접힘(has) · 펼침 has · limit · loading · none. 헤더를 눌러 펼치고 접기
          </p>
          <div className="grid grid-cols-3 items-start gap-16">
            <RecommendationDemo content="has" defaultExpanded={false} />
            <RecommendationDemo content="has" />
            <RecommendationDemo content="limit" />
            <RecommendationDemo content="loading" />
            <RecommendationDemo content="none" />
          </div>
        </Section>

        <Section title="TagPicker">
          <p className="text-body-md text-text-secondary">
            ＋를 눌러 열기. 왼쪽은 3개 선택(default), 오른쪽은 4개 선택(limit). 검색어를 넣으면 새 태그 만들기 줄이 나온다
          </p>
          <div className="flex gap-48">
            <TagPickerDemo initialSelected={["dev", "frontend", "design"]} />
            <TagPickerDemo initialSelected={["dev", "frontend", "design", "research"]} />
          </div>
        </Section>

        <Section title="SaveStatus · MemoMetaRow">
          <div className="flex items-center gap-24">
            <SaveStatus status="saving" />
            <SaveStatus status="saved" />
            <SaveStatus status="failed" />
          </div>
          <div className="flex flex-col gap-8">
            <MemoMetaRow label="생성일" icon="clock" value="2026년 10월 8일 21:40" />
            <MemoMetaRow type="tags" label="태그" icon="tag">
              <TagChip label="개발 › 프론트엔드" color="violet" size="md" isRemovable />
              <TagChip label="리서치" color="amber" size="md" isRemovable />
            </MemoMetaRow>
          </div>
        </Section>

        <Section title="AttachmentItem">
          <div className="grid w-fit grid-cols-3 gap-12">
            {(["image", "file"] as const).flatMap((type) =>
              (["uploading", "done", "failed"] as const).map((status) => (
                <AttachmentItem
                  key={`${type}-${status}`}
                  fileName="기말 리포트 자료.pdf"
                  type={type}
                  status={status}
                  progress={45}
                  detail={status === "failed" ? "업로드 실패 · 10MB 이하만 올릴 수 있어요" : "1.2MB"}
                  className="w-[300px]"
                />
              )),
            )}
          </div>
        </Section>

        <Section title="AiResultCard">
          <div className="grid grid-cols-3 gap-12">
            <AiResultCard status="loading" format="summary" usedMemoCount={2} />
            <AiResultCard
              status="done"
              format="summary"
              usedMemoCount={2}
              result={{
                title: "6차 세미나 요약본",
                body: "accept/reject 반응만으로는 이득과 손실 중 무엇을 더 중요하게 봤는지 알기 어렵다.",
              }}
            />
            <AiResultCard status="failed" format="summary" usedMemoCount={2} />
          </div>
        </Section>

        <Section title="InlineBanner">
          <div className="grid w-[760px] grid-cols-2 gap-12">
            {(["info", "warning", "error"] as const).flatMap((type) =>
              [false, true].map((isClosable) => (
                <InlineBanner key={`${type}-${isClosable}`} type={type} isClosable={isClosable}>
                  {{ info: "재생성하면 지금 결과는 사라져요. 필요하면 먼저 저장해 주세요.", warning: "메모는 10개까지 담을 수 있어요. 하나를 빼고 추가해 주세요.", error: "저장하지 못했어요. 네트워크 연결을 확인한 뒤 다시 시도해 주세요." }[type]}
                </InlineBanner>
              )),
            )}
          </div>
        </Section>

        <Section title="Skeleton">
          <div className="grid grid-cols-3 items-start gap-24">
            <Skeleton type="list" />
            <Skeleton type="card" />
            <Skeleton type="text" />
          </div>
        </Section>

        <Section title="Menu · MenuItem">
          <p className="text-body-md text-text-secondary">⋯을 눌러 열기. 체크(단일 선택 현재 값) · 아이콘 없음 · 비활성 · 위험</p>
          <MenuDemo />
        </Section>

        <Section title="EmptyState">
          <div className="grid grid-cols-2 gap-16">
            {(["no-memo", "no-search", "no-filter", "not-found"] as const).map((type) => (
              <div key={type} className="flex justify-center rounded-lg border border-border-subtle">
                <EmptyState type={type} />
              </div>
            ))}
          </div>
        </Section>

        <Section title="Modal">
          <p className="text-body-md text-text-secondary">눌러서 열기. 위험(삭제)은 바깥을 눌러도 닫히지 않는다 (AlertDialog)</p>
          <ModalDemo />
        </Section>

        <Section title="Toast">
          <p className="text-body-md text-text-secondary">
            띄우기는 showToast(). 4초 뒤 사라지고 action이 있으면 6초
          </p>
          <div className="grid w-fit grid-cols-2 gap-x-24 gap-y-12">
            {(["info", "success", "error"] as const).flatMap((type) =>
              [false, true].map((hasAction) => (
                <Toast
                  key={`${type}-${hasAction}`}
                  type={type}
                  label={{ info: "메모를 보관함으로 옮겼어요", success: "결과를 클립보드에 복사했어요", error: "저장하지 못했어요" }[type]}
                  hasAction={hasAction}
                  className="w-fit"
                />
              )),
            )}
          </div>
        </Section>

        <Section title="Checkbox">
          <div className="grid w-fit grid-cols-[96px_repeat(2,48px)] items-center gap-y-12">
            <span />
            <span className="text-label-sm text-text-tertiary">default</span>
            <span className="text-label-sm text-text-tertiary">disabled</span>
            {(["off", "on", "indeterminate"] as const).map((checked) => (
              <div key={checked} className="contents">
                <span className="text-label-sm text-text-tertiary">{checked}</span>
                <Checkbox checked={checked} aria-label={checked} />
                <Checkbox checked={checked} state="disabled" aria-label={`${checked} disabled`} />
              </div>
            ))}
          </div>
        </Section>

        <Section title="MemoChip">
          <div className="flex gap-8">
            <MemoChip label="6차 세미나" />
            <MemoChip label="제목이 아주 긴 메모는 120에서 말줄임" />
            <MemoChip label="6차 세미나" isRemovable={false} />
          </div>
        </Section>

        <Section title="PromptInput · FormatOptionGroup">
          <p className="text-body-md text-text-secondary">
            입력·칩 빼기·형식 선택을 직접 해 볼 수 있음. 왼쪽 위부터 empty, no-memo, ready,
            overflow, limit, generating
          </p>
          <div className="grid grid-cols-2 gap-16">
            <PromptInputDemo memoCount={0} />
            <PromptInputDemo memoCount={0} initialValue="기획 경선 관련 부분만 뽑아 요약해 줘" />
            <PromptInputDemo memoCount={2} initialValue="두 메모에서 공통으로 나온 문제만 정리해 줘" />
            <PromptInputDemo memoCount={5} initialValue="메모별 핵심 주장만 표로 비교해 줘" />
            <PromptInputDemo memoCount={10} initialValue="메모별 핵심 주장만 표로 비교해 줘" />
            <PromptInputDemo
              memoCount={2}
              initialValue="두 메모에서 공통으로 나온 문제만 정리해 줘"
              state="generating"
            />
          </div>
        </Section>

        <Section title={`Icon (${iconNames.length})`}>
          <div className="grid grid-cols-6 gap-8">
            {iconNames.map((name) => (
              <div
                key={name}
                className="flex flex-col items-center gap-8 rounded-md border border-border-subtle px-8 py-12"
              >
                <div className="flex items-end gap-12 text-icon-primary">
                  {iconSizes.map((size) => (
                    <Icon key={size} name={name} size={size} />
                  ))}
                </div>
                <span className="text-label-sm text-text-secondary">{name}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-24">
            {iconColors.map((color) => (
              <div key={color.name} className="flex flex-col items-center gap-6">
                <div className={`flex gap-8 ${color.className}`}>
                  <Icon name="memo-new" size={20} />
                  <Icon name="ai" size={20} />
                  <Icon name="warning" size={20} />
                </div>
                <span className="text-label-sm text-text-tertiary">{color.name}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </main>
  );
}
