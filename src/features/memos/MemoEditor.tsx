"use client";

import { Fragment, useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/base/Button";
import { Divider } from "@/components/base/Divider";
import { IconButton } from "@/components/base/IconButton";
import { TagChip } from "@/components/base/TagChip";
import { AttachmentItem } from "@/components/composite/AttachmentItem";
import { Menu, MenuItem, MenuSeparator } from "@/components/composite/Menu";
import { MemoMetaRow } from "@/components/composite/MemoMetaRow";
import { SaveStatus } from "@/components/composite/SaveStatus";
import { TagPicker, type TagPickerItem } from "@/components/composite/TagPicker";
import { InlineBanner } from "@/components/feedback/InlineBanner";
import { Modal } from "@/components/feedback/Modal";
import { showToast } from "@/components/feedback/Toast";
import { IconChevronRight } from "@/components/icons/IconChevronRight";
import { useActiveMemo } from "@/lib/active-memo";
import { useAiBasket } from "@/lib/ai-basket";
import { formatDateTime, getTagLabel, getTagPath } from "@/lib/data/memos";
import { useShellUi } from "@/lib/shell-ui";
import { getTagDepth, useTags } from "@/lib/tags-store";
import type { Attachment, Tag } from "@/lib/types";

const SAVE_DELAY_MS = 800;
const MAX_TAGS = 4;
// 첨부 업로드 mock: 10MB를 넘으면 실패 (피그마 AttachmentItem failed 문구)
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
// 제목·본문은 편집 영역이 넓어져도(사이드바·AI 패널 접힘) 기본 폭 692로 가운데 정렬 (피그마 collapsed 프레임)
const CONTENT_COLUMN = "mx-auto w-full max-w-[692px]";

export type EditorMemo = {
  memoId: string | null;
  title: string;
  body: string;
  tagIds: string[];
  createdAt: string;
  updatedAt?: string;
  attachments: Attachment[];
};

type EditorAttachment = Attachment & {
  status: "uploading" | "done" | "failed";
  progress: number;
  file?: File;
};

// 태그 트리를 TagPicker 목록 순서(부모 바로 아래 자식)로 편다
function flattenTags(tags: Tag[], parentId: string | null = null): TagPickerItem[] {
  return tags
    .filter((tag) => tag.parentId === parentId)
    .flatMap((tag) => [
      { id: tag.id, name: tag.name, color: tag.color, depth: getTagDepth(tag, tags) },
      ...flattenTags(tags, tag.id),
    ]);
}

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

type MemoEditorProps = {
  initial: EditorMemo;
  // new: ME-01 메모 작성, detail: MD-01 메모 상세 (경로 앞 "전체 메모", 최종 수정, AI 정리·더보기)
  variant?: "new" | "detail";
  // 새 메모는 아직 저장한 적이 없어 상태를 보여주지 않는다 (피그마 ME-01 empty)
  initialSaveStatus?: "saved" | "failed" | null;
  // 자동 저장 mock이 실패하게 한다 (?state=save-error). 다시 시도하면 성공한다
  failSaves?: boolean;
};

// ME-01 메모 작성 편집기 (피그마 editor 403:5464). MD-01 메모 상세도 같은 편집기를 쓴다
export function MemoEditor({
  initial,
  variant = "new",
  initialSaveStatus = null,
  failSaves = false,
}: MemoEditorProps) {
  const isDetail = variant === "detail";
  const basket = useAiBasket();
  const { setIsAiPanelOpen } = useShellUi();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const router = useRouter();
  const { tags, addTag } = useTags();
  const { setActiveMemo } = useActiveMemo();
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [tagIds, setTagIds] = useState(initial.tagIds);
  const [attachments, setAttachments] = useState<EditorAttachment[]>(
    initial.attachments.map((a) => ({ ...a, status: "done", progress: 100 })),
  );
  const [saveStatus, setSaveStatus] = useState<"saving" | "saved" | "failed" | null>(initialSaveStatus);
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const shouldFailRef = useRef(failSaves);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const uploadSeqRef = useRef(0);

  // 탭 줄과 AI 패널에 지금 메모를 알린다. 저장 실패면 탭에 파란 점이 남는다
  useEffect(() => {
    setActiveMemo({
      memoId: initial.memoId,
      title: title.trim() || "새로운 메모",
      tagIds,
      isUnsaved: saveStatus === "failed",
    });
  }, [initial.memoId, title, tagIds, saveStatus, setActiveMemo]);
  useEffect(() => () => setActiveMemo(null), [setActiveMemo]);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  // 자동 저장 mock (IN-03): 바꾸면 저장 중 → 잠시 뒤 저장됨
  function scheduleSave() {
    setSaveStatus("saving");
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSaveStatus(shouldFailRef.current ? "failed" : "saved");
    }, SAVE_DELAY_MS);
  }

  function retrySave() {
    shouldFailRef.current = false;
    scheduleSave();
  }

  function toggleTag(tagId: string) {
    setTagIds((prev) => (prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]));
    scheduleSave();
  }

  // 새 태그는 마지막에 고른 태그 아래에 만든다. 그 태그가 가장 아래 단계(3)면 최상위로 (10/18 결정)
  function createTag(name: string) {
    const last = tags.find((t) => t.id === tagIds[tagIds.length - 1]);
    const parentId = last && getTagDepth(last, tags) < 3 ? last.id : null;
    const tag = addTag(name, parentId);
    if (tagIds.length < MAX_TAGS) {
      setTagIds((prev) => [...prev, tag.id]);
      scheduleSave();
    }
  }

  // 업로드 mock: 진행률이 오르다가 끝나면 done, 10MB를 넘으면 중간에 failed
  function upload(id: string, file: File) {
    const tooBig = file.size > MAX_UPLOAD_BYTES;
    const timer = setInterval(() => {
      setAttachments((prev) =>
        prev.map((a) => {
          if (a.id !== id || a.status !== "uploading") return a;
          const progress = Math.min(100, a.progress + 15);
          if (tooBig && progress >= 45) {
            clearInterval(timer);
            return { ...a, status: "failed", progress };
          }
          if (progress === 100) clearInterval(timer);
          return { ...a, progress, status: progress === 100 ? "done" : "uploading" };
        }),
      );
    }, 150);
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>, type: "file" | "image") {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    for (const file of files) {
      uploadSeqRef.current += 1;
      const id = `upload-${uploadSeqRef.current}`;
      setAttachments((prev) => [
        ...prev,
        { id, name: file.name, type, size: formatSize(file.size), status: "uploading", progress: 0, file },
      ]);
      upload(id, file);
    }
    if (files.length > 0) scheduleSave();
  }

  function handleAttachmentAction(attachment: EditorAttachment) {
    if (attachment.status === "failed" && attachment.file) {
      // 다시 시도: 같은 파일로 처음부터
      setAttachments((prev) =>
        prev.map((a) => (a.id === attachment.id ? { ...a, status: "uploading", progress: 0 } : a)),
      );
      upload(attachment.id, attachment.file);
      return;
    }
    // 업로드 중이면 취소, 끝났으면 삭제
    setAttachments((prev) => prev.filter((a) => a.id !== attachment.id));
    scheduleSave();
  }

  const firstTagPath = tagIds[0] ? getTagPath(tagIds[0], tags) : ["미분류"];
  const breadcrumb = [...(isDetail ? ["전체 메모"] : []), ...firstTagPath, title.trim() || "새로운 메모"];

  // 이 메모로 AI 정리 (피그마 MD-01 ai-start): 이 메모를 AI 입력창에 담고 패널을 연다
  function startAiWithThisMemo() {
    if (initial.memoId && !basket.has(initial.memoId)) {
      basket.toggle({ id: initial.memoId, title: title.trim() || "새로운 메모" });
    }
    setIsAiPanelOpen(true);
  }
  const charCount = body.length;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-bg-canvas">
      <div className="flex items-center justify-between px-24 py-12">
        <nav aria-label="메모 위치" className="flex items-center gap-6 text-label-sm">
          {breadcrumb.map((part, i) => (
            <Fragment key={`${part}-${i}`}>
              {i > 0 && <IconChevronRight size={16} className="text-icon-disabled" />}
              <span className={i === breadcrumb.length - 1 ? "text-text-primary" : "text-text-tertiary"}>
                {part}
              </span>
            </Fragment>
          ))}
        </nav>
        <div className="flex items-center gap-12">
          {saveStatus && <SaveStatus status={saveStatus} onRetry={retrySave} />}
          {isDetail && (
            <>
              <Button label="이 메모로 AI 정리" variant="secondary" icon="ai" onClick={startAiWithThisMemo} />
              <Menu
                open={isMoreMenuOpen}
                onOpenChange={setIsMoreMenuOpen}
                trigger={
                  <IconButton
                    icon="more"
                    size="sm"
                    aria-label="더보기"
                    // 메뉴가 열려 있는 동안 눌린 상태 (피그마 more-menu)
                    state={isMoreMenuOpen ? "selected" : "default"}
                  />
                }
              >
                <MenuItem label="태그 편집" icon="tag" onSelect={() => setIsTagPickerOpen(true)} />
                <MenuSeparator />
                <MenuItem label="메모 삭제" icon="trash" type="danger" onSelect={() => setIsDeleteConfirmOpen(true)} />
              </Menu>
            </>
          )}
        </div>
      </div>
      <Divider />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {saveStatus === "failed" && (
          <div className={`${CONTENT_COLUMN} px-24 pt-16`}>
            <InlineBanner type="error">
              연결이 끊겨 저장하지 못했어요. 쓴 내용은 이 기기에 남아 있고, 다시 연결되면 자동으로 저장해요.
            </InlineBanner>
          </div>
        )}
        <div className={`${CONTENT_COLUMN} flex flex-col gap-16 px-24 py-20`}>
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              scheduleSave();
            }}
            placeholder="새로운 메모"
            aria-label="메모 제목"
            className="w-full bg-transparent text-title-lg text-text-primary outline-none placeholder:text-text-tertiary"
          />
          <div className="flex flex-col gap-8">
            <MemoMetaRow label="생성일" icon="clock" value={formatDateTime(initial.createdAt)} />
            {isDetail && initial.updatedAt && (
              <MemoMetaRow label="최종 수정" icon="clock" value={formatDateTime(initial.updatedAt)} />
            )}
            <TagPicker
              open={isTagPickerOpen}
              onOpenChange={setIsTagPickerOpen}
              items={flattenTags(tags)}
              selectedIds={tagIds}
              onToggle={toggleTag}
              onCreate={createTag}
            >
              {/* 팝오버는 태그 줄 아래에 붙는다 */}
              <div>
                <MemoMetaRow type="tags" label="태그" icon="tag">
                  {tagIds.map((tagId) => {
                    const tag = tags.find((t) => t.id === tagId);
                    if (!tag) return null;
                    return (
                      <TagChip
                        key={tagId}
                        label={getTagLabel(tag, tags)}
                        color={tag.color}
                        size="md"
                        isRemovable
                        onRemove={() => toggleTag(tagId)}
                      />
                    );
                  })}
                  {/* 태그가 4개가 되면 추가 버튼을 숨긴다 (피그마 MemoMetaRow 설명) */}
                  {tagIds.length < MAX_TAGS && (
                    <IconButton
                      icon="plus"
                      size="sm"
                      aria-label="태그 추가"
                      aria-haspopup="dialog"
                      aria-expanded={isTagPickerOpen}
                      onClick={() => setIsTagPickerOpen(true)}
                    />
                  )}
                </MemoMetaRow>
              </div>
            </TagPicker>
          </div>
        </div>
        <Divider />
        <div className={`${CONTENT_COLUMN} flex flex-1 flex-col gap-16 px-24 py-20`}>
          <textarea
            value={body}
            onChange={(event) => {
              setBody(event.target.value);
              scheduleSave();
            }}
            placeholder="내용을 입력하세요"
            aria-label="메모 본문"
            className="field-sizing-content min-h-26 w-full resize-none bg-transparent text-body-lg text-text-primary outline-none placeholder:text-text-tertiary"
          />
          {attachments.map((attachment) => (
            <AttachmentItem
              key={attachment.id}
              fileName={attachment.name}
              type={attachment.type}
              status={attachment.status}
              progress={attachment.progress}
              detail={attachment.status === "failed" ? "업로드 실패 · 10MB 이하만 올릴 수 있어요" : attachment.size}
              onAction={() => handleAttachmentAction(attachment)}
              className="w-[300px]"
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle px-24 py-8">
        <span className="text-label-sm text-text-tertiary">
          {charCount}자{attachments.length > 0 && ` · 첨부 ${attachments.length}`}
        </span>
        <div className="flex gap-2">
          <IconButton icon="attach" size="sm" aria-label="파일 첨부" onClick={() => fileInputRef.current?.click()} />
          <IconButton icon="image" size="sm" aria-label="이미지 첨부" onClick={() => imageInputRef.current?.click()} />
          <IconButton
            icon="tag"
            size="sm"
            aria-label="태그 고르기"
            aria-haspopup="dialog"
            aria-expanded={isTagPickerOpen}
            onClick={() => setIsTagPickerOpen(true)}
          />
          <IconButton icon="trash" size="sm" aria-label="메모 삭제" onClick={() => setIsDeleteConfirmOpen(true)} />
        </div>
        <input ref={fileInputRef} type="file" multiple hidden onChange={(e) => handleFiles(e, "file")} />
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e, "image")}
        />
      </div>
      <Modal
        open={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        type="danger"
        title="메모를 삭제할까요?"
        description={`'${title.trim() || "새로운 메모"}'를 삭제하면 되돌릴 수 없어요.`}
        confirmLabel="삭제"
        onConfirm={() => {
          // mock이라 실제 목록에서는 지워지지 않는다. 데이터 저장을 붙일 때 연결
          router.push("/memos");
          showToast({ type: "info", label: "메모를 삭제했어요" });
        }}
      />
    </div>
  );
}
