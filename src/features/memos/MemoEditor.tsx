"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Divider } from "@/components/base/Divider";
import { IconButton } from "@/components/base/IconButton";
import { TagChip } from "@/components/base/TagChip";
import { AttachmentItem } from "@/components/composite/AttachmentItem";
import { MemoMetaRow } from "@/components/composite/MemoMetaRow";
import { SaveStatus } from "@/components/composite/SaveStatus";
import { InlineBanner } from "@/components/feedback/InlineBanner";
import { IconChevronRight } from "@/components/icons/IconChevronRight";
import { useActiveMemo } from "@/lib/active-memo";
import { formatDateTime, getTagLabel, getTagPath, getTags } from "@/lib/data/memos";
import type { Attachment } from "@/lib/types";

const SAVE_DELAY_MS = 800;
const MAX_TAGS = 4;

export type EditorMemo = {
  memoId: string | null;
  title: string;
  body: string;
  tagIds: string[];
  createdAt: string;
  attachments: Attachment[];
};

type MemoEditorProps = {
  initial: EditorMemo;
  // 새 메모는 아직 저장한 적이 없어 상태를 보여주지 않는다 (피그마 ME-01 empty)
  initialSaveStatus?: "saved" | "failed" | null;
  // 자동 저장 mock이 실패하게 한다 (?state=save-error). 다시 시도하면 성공한다
  failSaves?: boolean;
};

// ME-01 메모 작성 편집기 (피그마 editor 403:5464). MD-01 메모 상세도 같은 편집기를 쓴다
export function MemoEditor({ initial, initialSaveStatus = null, failSaves = false }: MemoEditorProps) {
  const tags = getTags();
  const { setActiveMemo } = useActiveMemo();
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [tagIds, setTagIds] = useState(initial.tagIds);
  const [attachments, setAttachments] = useState(initial.attachments);
  const [saveStatus, setSaveStatus] = useState<"saving" | "saved" | "failed" | null>(initialSaveStatus);
  const shouldFailRef = useRef(failSaves);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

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

  const firstTagPath = tagIds[0] ? getTagPath(tagIds[0], tags) : ["미분류"];
  const breadcrumb = [...firstTagPath, title.trim() || "새로운 메모"];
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
        {saveStatus && <SaveStatus status={saveStatus} onRetry={retrySave} />}
      </div>
      <Divider />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {saveStatus === "failed" && (
          <InlineBanner type="error" className="mx-24 mt-16">
            연결이 끊겨 저장하지 못했어요. 쓴 내용은 이 기기에 남아 있고, 다시 연결되면 자동으로 저장해요.
          </InlineBanner>
        )}
        <div className="flex flex-col gap-16 px-24 py-20">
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
                    onRemove={() => {
                      setTagIds((prev) => prev.filter((id) => id !== tagId));
                      scheduleSave();
                    }}
                  />
                );
              })}
              {/* 태그가 4개가 되면 추가 버튼을 숨긴다. 태그 고르기(TagPicker)는 2차에서 연결 */}
              {tagIds.length < MAX_TAGS && <IconButton icon="plus" size="sm" aria-label="태그 추가" />}
            </MemoMetaRow>
          </div>
        </div>
        <Divider />
        <div className="flex flex-1 flex-col gap-16 px-24 py-20">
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
              detail={attachment.size}
              onAction={() => {
                setAttachments((prev) => prev.filter((a) => a.id !== attachment.id));
                scheduleSave();
              }}
              className="w-[300px]"
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle px-24 py-8">
        <span className="text-label-sm text-text-tertiary">
          {charCount}자{attachments.length > 0 && ` · 첨부 ${attachments.length}`}
        </span>
        {/* 첨부·이미지·태그·삭제는 2차에서 연결 */}
        <div className="flex gap-2">
          <IconButton icon="attach" size="sm" aria-label="파일 첨부" />
          <IconButton icon="image" size="sm" aria-label="이미지 첨부" />
          <IconButton icon="tag" size="sm" aria-label="태그 추가" />
          <IconButton icon="trash" size="sm" aria-label="메모 삭제" />
        </div>
      </div>
    </div>
  );
}
