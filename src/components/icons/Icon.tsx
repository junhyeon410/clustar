// 자동 생성 파일 (scripts/build-icons.mjs)
import type { IconProps } from "./IconBase";
import { IconAi } from "./IconAi";
import { IconAiRecord } from "./IconAiRecord";
import { IconArrowLeft } from "./IconArrowLeft";
import { IconAttach } from "./IconAttach";
import { IconCalendar } from "./IconCalendar";
import { IconCheck } from "./IconCheck";
import { IconChevronDown } from "./IconChevronDown";
import { IconChevronLeft } from "./IconChevronLeft";
import { IconChevronRight } from "./IconChevronRight";
import { IconChevronUp } from "./IconChevronUp";
import { IconClock } from "./IconClock";
import { IconClose } from "./IconClose";
import { IconCopy } from "./IconCopy";
import { IconDownload } from "./IconDownload";
import { IconEdit } from "./IconEdit";
import { IconError } from "./IconError";
import { IconFile } from "./IconFile";
import { IconFilter } from "./IconFilter";
import { IconFormatBrief } from "./IconFormatBrief";
import { IconFormatStructure } from "./IconFormatStructure";
import { IconFormatSummary } from "./IconFormatSummary";
import { IconGraph } from "./IconGraph";
import { IconGrip } from "./IconGrip";
import { IconImage } from "./IconImage";
import { IconInfo } from "./IconInfo";
import { IconMemoAll } from "./IconMemoAll";
import { IconMemoNew } from "./IconMemoNew";
import { IconMinus } from "./IconMinus";
import { IconMore } from "./IconMore";
import { IconPlus } from "./IconPlus";
import { IconRefresh } from "./IconRefresh";
import { IconSave } from "./IconSave";
import { IconSearch } from "./IconSearch";
import { IconSend } from "./IconSend";
import { IconSettings } from "./IconSettings";
import { IconSidebar } from "./IconSidebar";
import { IconSuccess } from "./IconSuccess";
import { IconTag } from "./IconTag";
import { IconTrash } from "./IconTrash";
import { IconUser } from "./IconUser";
import { IconWarning } from "./IconWarning";

export const icons = {
  "ai": IconAi,
  "ai-record": IconAiRecord,
  "arrow-left": IconArrowLeft,
  "attach": IconAttach,
  "calendar": IconCalendar,
  "check": IconCheck,
  "chevron-down": IconChevronDown,
  "chevron-left": IconChevronLeft,
  "chevron-right": IconChevronRight,
  "chevron-up": IconChevronUp,
  "clock": IconClock,
  "close": IconClose,
  "copy": IconCopy,
  "download": IconDownload,
  "edit": IconEdit,
  "error": IconError,
  "file": IconFile,
  "filter": IconFilter,
  "format-brief": IconFormatBrief,
  "format-structure": IconFormatStructure,
  "format-summary": IconFormatSummary,
  "graph": IconGraph,
  "grip": IconGrip,
  "image": IconImage,
  "info": IconInfo,
  "memo-all": IconMemoAll,
  "memo-new": IconMemoNew,
  "minus": IconMinus,
  "more": IconMore,
  "plus": IconPlus,
  "refresh": IconRefresh,
  "save": IconSave,
  "search": IconSearch,
  "send": IconSend,
  "settings": IconSettings,
  "sidebar": IconSidebar,
  "success": IconSuccess,
  "tag": IconTag,
  "trash": IconTrash,
  "user": IconUser,
  "warning": IconWarning,
};

export type IconName = keyof typeof icons;

export const iconNames = Object.keys(icons) as IconName[];

export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Component = icons[name];
  return <Component {...props} />;
}
