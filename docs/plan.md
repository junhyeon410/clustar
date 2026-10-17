# CLUSTAR 개발 구현 플랜

Cursor 터미널에서 Claude Code로 피그마 디자인을 실제 웹앱으로 옮기기 위한 순서표. (2026.10.15)

진행 순서는 **0. 준비 → 1. 폴더·프로젝트 세팅 → 2. 디자인 토큰 → 3. 컴포넌트 → 4. 화면**이다. 각 단계 끝에 "확인" 항목을 통과해야 다음으로 넘어간다. 단계마다 Claude Code에 붙여넣을 프롬프트를 같이 적었다.

## 이 플랜에서 미리 정한 것

| 항목 | 정한 값 | 이유 |
|---|---|---|
| 프레임워크 | Next.js (App Router) + TypeScript | 피그마 이름 규칙이 이미 React 기준(PascalCase 컴포넌트, camelCase props)이다 |
| 스타일 | Tailwind CSS v4 | 토큰을 CSS 변수와 클래스로 바로 연결할 수 있다 |
| 동작·접근성 | Radix UI 직접 사용 (shadcn/ui 안 씀, 10/15 결정) | Modal·Menu·Select·Tooltip의 포커스 처리, 키보드 이동, aria를 Radix가 맡고, 스타일은 처음부터 CLUSTAR 토큰으로만 쓴다. 코드가 피그마 컴포넌트와 1:1로 남는다 |
| 플랫폼 | 데스크톱 웹 우선 | 기능 명세서에서 반응형 웹(PLAT-01)이 Won't |
| 데이터 | 화면 단계까지는 mock 데이터 | 로그인·DB·AI API는 화면을 다 만든 뒤 별도 단계로 붙인다. 지금 정하면 UI 작업이 막힌다 |
| 패키지 매니저 | npm | 도구를 하나라도 덜 쓰기 위해. pnpm을 쓰고 있으면 바꿔도 된다 |

플랜 끝의 "나중에 정할 것"에 아직 열려 있는 선택지를 모았다.

---

## 0. 준비

1. Node.js 20 이상 확인: `node -v`
2. 프로젝트 폴더를 Cursor로 열고 터미널에서 `claude` 실행
3. **Figma MCP 연결** (토큰·화면을 피그마에서 직접 읽어오기 위해)
   ```bash
   claude mcp add --transport http figma https://mcp.figma.com/mcp
   ```
   Claude Code 안에서 `/mcp` → figma → 인증. 연결 후 이렇게 확인한다.
   > 피그마 파일 `Lu1cqv0jmyPlbaHR6jxKbQ`의 페이지 목록을 get_metadata로 보여줘.

   `sprint 1`, `Components` 페이지가 보이면 성공이다. 클라우드 쪽에서 같은 호출을 했을 땐 `cover` 페이지 하나만 나왔다. 로컬에서도 그렇다면 파일 권한이나 페이지 공개 상태를 먼저 확인해야 한다.
4. 아이콘 SVG 내보내기 (사람 손이 더 빠른 작업): 피그마 Icons 보드(node 368:42815)의 41개를 SVG로 export해서 나중에 `assets/icons/`에 넣는다. 파일명은 `memo-new.svg`처럼 `icon/` 뒤 이름만.

---

## 1. 폴더·프로젝트 세팅

### 1-1. 프로젝트 만들기

```bash
# Claude Code를 실행 중인 폴더(clustar) 안에서 바로 만든다. 하위 폴더를 따로 만들면 git 저장소가 이중으로 생긴다
npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
npm i radix-ui clsx tailwind-merge class-variance-authority
```

- `radix-ui`: Radix 컴포넌트가 한 패키지에 다 들어 있다. `import { Dialog } from "radix-ui"`로 쓴다.
- `clsx` + `tailwind-merge`: 클래스 합치는 `cn()` 함수용.
- `class-variance-authority`(cva): `variant`·`size` 같은 피그마 속성을 클래스 묶음으로 정리하는 도구. 피그마 variant 표를 코드로 옮기기 가장 편하다.

Toast용 `sonner`, TagPicker 검색용 `cmdk`는 3단계에서 해당 컴포넌트를 만들 때 설치한다.

### 1-2. 폴더 구조

```
clustar/
├─ CLAUDE.md                     ← Claude Code가 매번 읽는 규칙 (아래 1-3)
├─ docs/
│  ├─ design/                    ← 프로젝트 문서 8개 그대로 복사
│  │  ├─ PRD.md
│  │  ├─ 기능 명세서.md
│  │  ├─ 화면 목록.md
│  │  ├─ 컴포넌트 목록.md
│  │  ├─ 컬러 토큰.md
│  │  ├─ 타이포 토큰.md
│  │  ├─ 간격·라운드 토큰.md
│  │  └─ 아이콘.md
│  └─ plan.md                    ← 이 문서
├─ assets/icons/                 ← 피그마에서 내보낸 SVG 원본
└─ src/
   ├─ app/
   │  ├─ globals.css             ← 토큰 import + Tailwind 테마 연결
   │  ├─ (marketing)/page.tsx    ← LP-01
   │  ├─ (auth)/login/           ← AU-01
   │  ├─ (auth)/session-expired/ ← AU-02
   │  ├─ (app)/layout.tsx        ← AppShell (레일 + 사이드 패널 + AI 패널)
   │  ├─ (app)/memo/new/         ← ME-01
   │  ├─ (app)/memos/            ← ML-01, ML-02 (?view=card)
   │  ├─ (app)/memos/[id]/       ← MD-01
   │  ├─ (app)/ai-records/       ← AR-01
   │  ├─ (app)/ai-records/[id]/  ← AR-02
   │  ├─ (app)/graph/            ← GR-01
   │  ├─ (app)/settings/         ← ST-01
   │  └─ dev/                    ← 토큰·컴포넌트 카탈로그 (개발 확인용)
   ├─ styles/tokens/
   │  ├─ primitives.css          ← 원색 값 (화면에서 직접 안 씀)
   │  ├─ semantic.css            ← Light/Dark 색
   │  ├─ typography.css          ← 텍스트 스타일 13개
   │  └─ dimension.css           ← spacing, radius
   ├─ components/
   │  ├─ icons/                  ← IconMemoNew.tsx ... (SVG에서 자동 생성)
   │  ├─ base/                   ← 컴포넌트 목록 1단계
   │  ├─ composite/              ← 2단계
   │  ├─ feedback/               ← 3단계 (Modal, Toast, EmptyState ...)
   │  ├─ ai/                     ← 3단계 AI 패널 (PromptInput, AiResultCard ...)
   │  └─ layout/                 ← AppShell, Rail, SidePanel, AiPanel
   ├─ features/                  ← 화면 하나에서만 쓰는 조각 (graph 노드 등)
   ├─ lib/
   │  ├─ utils.ts                ← cn()
   │  ├─ types.ts                ← Memo, Tag, AiRecord 타입
   │  └─ data/                   ← mock 데이터 접근 함수 (나중에 실제 API로 교체)
   └─ mocks/                     ← memos.ts, tags.ts, aiRecords.ts
```

정한 이유:

- `components/` 하위 폴더를 컴포넌트 목록 문서의 1·2·3단계와 맞췄다. 만드는 순서와 폴더가 같아야 "다음에 뭘 만들지"가 헷갈리지 않는다.
- Radix는 CLUSTAR 컴포넌트 파일 안에서만 import 한다. 화면은 항상 `Modal`(CLUSTAR)을 쓰고 `Dialog`(Radix)를 직접 쓰지 않는다. 피그마 컴포넌트 = 코드 컴포넌트가 1:1로 유지된다.
- 화면 ID를 라우트 파일 상단 주석에 적는다(`// ME-01 메모 작성`). 피그마 프레임 이름과 바로 대응된다.
- `lib/data/`를 거쳐서만 데이터를 읽게 해두면, 나중에 mock을 실제 API로 바꿀 때 화면 코드는 안 건드린다.

### 1-3. CLAUDE.md

프로젝트 루트에 아래 내용을 그대로 넣는다. 단계가 진행되면서 "현재 단계"만 고쳐 쓰면 된다.

````markdown
# CLUSTAR

여러 곳에 흩어진 메모를 모아 AI로 결과물을 만드는 메모 웹앱. 데스크톱 웹 우선.
기획·디자인 기준 문서는 docs/design/에 있다. 문서와 코드가 다르면 문서를 따르고, 피그마와 문서가 다르면 피그마가 기준이다.

## 스택
Next.js (App Router), TypeScript, Tailwind CSS v4, Radix UI(radix-ui 패키지), cva, Pretendard
shadcn/ui는 쓰지 않는다. shadcn 명령어나 shadcn 스타일 코드를 가져오지 않는다
피그마 파일 키: Lu1cqv0jmyPlbaHR6jxKbQ (Figma MCP 연결됨)

## 현재 단계
2. 디자인 토큰  (플랜: docs/plan.md)

## 이름 규칙 (피그마와 1:1)
- 피그마 컴포넌트 이름 = React 컴포넌트 이름 (PascalCase). 약어는 한 단어: AiResultCard
- 피그마 속성 = props (camelCase, boolean은 is/has). 속성 값은 소문자·kebab-case 문자열 유니온
  예: <Button variant="primary" size="md" hasIcon icon="plus" />
- 속성 목록은 docs/design/컴포넌트 목록.md 의 "Figma 이름 규칙" 표를 그대로 따른다. 임의로 props를 추가하지 말고, 필요하면 먼저 묻는다
- 피그마의 state 속성 중 hover·pressed·focus는 CSS(:hover 등)로 처리하고 props로 만들지 않는다. selected·disabled·loading처럼 데이터가 정하는 상태만 props로 둔다
- 화면 ID(ME-01 등)는 docs/design/화면 목록.md 기준. 라우트 파일 첫 줄 주석에 적는다
- 아이콘: 피그마 icon/memo-new → IconMemoNew

## 토큰 사용 규칙
- 색은 semantic 토큰만 쓴다: bg-bg-canvas, text-text-primary, border-border-default, text-icon-secondary
  primitive(neutral/50 같은 원색)와 hex 값, Tailwind 기본 팔레트(gray-500 등)는 쓰지 않는다
- 글자는 텍스트 스타일 클래스만: text-title-xl, text-body-lg, text-label-md ... (display/*는 랜딩 전용)
- 간격은 토큰 값만: 0 2 4 6 8 12 16 20 24 32 40 48 64. 클래스 숫자 = px (p-16 = 16px)
- 라운드: rounded-sm(4) md(8) lg(12) xl(16) full. 안쪽 요소 라운드는 바깥보다 작거나 같게
- 아이콘 크기는 16·20·24만. 색은 currentColor로 받고 부모에서 text-icon-* 로 칠한다
- 다크 모드는 <html class="dark">. 컴포넌트 안에서 dark: 접두사를 쓰지 않는다 (토큰이 알아서 바뀜)

## 컴포넌트 규칙
- Radix는 base/composite/feedback/ai 컴포넌트 안에서만 import 한다. 화면(app/, features/)에서 radix-ui를 직접 import 하지 않는다
- Radix 기본 동작(포커스 가두기, Esc 닫기, 키보드 이동, aria)은 끄거나 덮어쓰지 않는다
- variant·size 같은 피그마 속성은 cva로 정리한다
- 보이는 것은 피그마 토큰·컴포넌트로만 만든다. 피그마에 없는 상태나 스타일(키보드 포커스, 열림·닫힘 애니메이션, 긴 Select 스크롤 등)이 필요하면 만들기 전에 물어본다
- 새 컴포넌트를 만들면 src/app/dev/components 카탈로그에 모든 variant·state를 나열한다
- 클래스 합치기는 cn() 사용

## 작업 방식
- 큰 작업은 계획을 먼저 보여주고 내가 확인한 다음 구현한다
- 피그마 노드를 구현할 때는 get_design_context 결과를 참고만 하고, 이미 있는 토큰·컴포넌트로 바꿔서 쓴다. 하드코딩된 값이 나오면 가장 가까운 토큰으로 맞추고 어디를 바꿨는지 알려준다
- 작업이 끝나면 npm run lint, npx tsc --noEmit, npm run build 를 돌리고 결과를 알려준다
- 단계 하나가 끝날 때마다 커밋한다. 메시지는 한국어로 짧게
````

### 1-4. Claude Code에 보낼 프롬프트

> docs/plan.md의 1단계를 진행해줘. 폴더 구조를 만들고, CLAUDE.md를 넣고, Pretendard를 next/font/local(또는 pretendard 패키지)로 연결해줘. 아직 토큰과 컴포넌트는 만들지 마.

### 1단계 확인

- [ ] `npm run dev`로 localhost:3000이 뜬다
- [ ] 폴더 구조가 위와 같다, `docs/design/`에 문서 8개가 있다
- [ ] 글자가 Pretendard로 나온다 (개발자 도구 → Computed → font-family)
- [ ] 첫 커밋

---

## 2. 디자인 토큰

### 2-1. 토큰을 어디서 가져오나

두 가지 출처를 같이 쓴다.

1. **문서(docs/design/*토큰.md)**: 이미 피그마 변수를 표로 옮겨둔 상태라 값이 다 있다. Claude Code가 이걸 읽고 CSS를 만든다.
2. **Figma MCP `get_variable_defs`**: 만든 뒤 피그마 실제 값과 맞는지 대조하는 데 쓴다. 문서 작성 이후 피그마에서 바뀐 값이 있으면 여기서 잡힌다.

문서만으로 먼저 만들고 MCP로 검증하는 순서다. MCP가 안 될 때도 진행이 막히지 않는다.

### 2-2. 파일별로 들어갈 내용

**primitives.css**: `:root`에 원색만. 이름은 `--neutral-0`, `--blue-50`, `--tag-rose-50`처럼 `--color-` 없이 둔다. Tailwind 테마에 안 넣었기 때문에 `bg-neutral-50` 같은 클래스가 아예 생기지 않는다. "primitive는 화면에 직접 쓰지 않는다"는 문서 규칙이 코드에서 강제된다.

**semantic.css**: Tailwind v4 `@theme` 안에 라이트 값, `.dark`에서 다크 값으로 덮어쓴다. 이름은 컬러 토큰 문서 규칙대로 `--color-` + 슬래시를 하이픈으로.

```css
@theme {
  --color-*: initial;                       /* Tailwind 기본 팔레트 제거 */
  --color-bg-canvas: var(--neutral-0);
  --color-text-primary: var(--neutral-90);
  --color-tag-rose-bg: var(--tag-rose-10);
  /* ... */
}
.dark {
  --color-bg-canvas: var(--neutral-90);
  --color-text-primary: var(--neutral-10);
  /* ... */
}
```

클래스 이름이 `bg-bg-canvas`, `text-text-primary`처럼 겹쳐 보이지만, 피그마 변수 이름을 그대로 검색할 수 있어서 이쪽을 택했다.

**typography.css**: 텍스트 스타일 13개를 Tailwind `--text-*`로. 크기·행간·굵기·자간이 클래스 하나에 묶인다.

```css
@theme {
  --text-*: initial;
  --text-title-xl: 24px;
  --text-title-xl--line-height: 32px;
  --text-title-xl--font-weight: 600;
  --text-title-xl--letter-spacing: -0.02em;
  /* display/xl ~ label/sm 13개 */
}
```

**dimension.css**: radius는 `--radius-sm: 4px` ~ `--radius-full: 9999px`. spacing은 `--spacing: 1px`로 두어 클래스 숫자가 px과 같게 만든다(`gap-12` = 12px). 피그마에서 본 숫자를 그대로 쓰면 된다. 대신 `p-3`처럼 토큰에 없는 값도 문법상 써진다는 단점이 있어서, 토큰 값만 쓰라는 규칙을 CLAUDE.md에 넣었다.

**주의할 점 하나**: `cn()`은 tailwind-merge를 쓰는데, `text-title-xl`(글자 크기)과 `text-text-primary`(색)를 둘 다 "text 색"으로 보고 하나를 지워버릴 수 있다. `lib/utils.ts`에서 `extendTailwindMerge`로 13개 텍스트 스타일을 font-size 그룹에 등록해야 한다.

### 2-3. 프롬프트

> docs/plan.md 2단계를 진행해줘. docs/design의 컬러·타이포·간격·라운드 토큰 문서를 읽고 src/styles/tokens/ 4개 파일을 만들어줘. 계획을 먼저 보여주고 내가 확인하면 만들어.

만든 다음:

> 피그마 파일 Lu1cqv0jmyPlbaHR6jxKbQ에서 get_variable_defs로 변수 값을 가져와서 tokens 파일과 다른 값이 있는지 표로 비교해줘. 고치지는 말고 차이만 보여줘.

> src/app/dev/tokens 페이지를 만들어줘. 색 토큰 전체를 스와치로, 텍스트 스타일 13개를 예시 문장으로, spacing·radius를 박스로 보여주고, 상단에 라이트/다크 토글을 넣어줘.

### 2단계 확인

- [ ] `/dev/tokens`에서 라이트·다크를 바꾸면 모든 스와치가 바뀐다
- [ ] 피그마 대조 결과 차이 0개 (있으면 어느 쪽을 맞출지 결정)
- [ ] `bg-gray-500`처럼 기본 팔레트 클래스를 써보면 색이 안 나온다 (팔레트 제거 확인)
- [ ] `cn("text-title-xl", "text-text-primary")` 결과에 두 클래스가 다 남는다
- [ ] 커밋

---

## 3. 컴포넌트

### 3-1. 먼저 아이콘

컴포넌트 대부분이 아이콘을 쓰니 가장 먼저 한다.

> assets/icons/의 SVG 41개를 src/components/icons/에 React 컴포넌트로 바꿔줘. 이름은 IconMemoNew 형식, stroke·fill 색은 currentColor로, size prop은 16 | 20 | 24만 받게 해줘. 이름으로 고를 수 있는 <Icon name="memo-new" /> 도 하나 만들어줘.

확인: `/dev/components`에 41개가 3가지 크기로 나오고, 부모 색(`text-icon-secondary`)을 따라 바뀐다.

### 3-2. 만드는 순서

> **10/18 변경**: 컴포넌트를 전부 만든 뒤 화면으로 넘어가지 않고, ML-01 모든 메모(default) 화면 하나에 필요한 컴포넌트만 먼저 만들어 조립해 본다. 앱 틀과 토큰이 실제 화면에서 맞는지 일찍 확인하기 위해서다. 나머지 컴포넌트는 그 뒤에 아래 순서대로 채운다.

컴포넌트 목록 문서의 1 → 2 → 3단계를 그대로 따른다. 아래 단계가 위 단계를 조합하기 때문이다. 각 줄의 오른쪽은 바탕이 되는 Radix 부품이다. "직접"은 Radix 없이 HTML 요소에 토큰만 입힌다.

**1단계 기본 요소**

| 순서 | 컴포넌트 | 바탕 |
|---|---|---|
| 1 | Button, IconButton | 직접 (button) + cva |
| 2 | TextField | 직접 (input) |
| 3 | Checkbox | Radix Checkbox (일부 선택 상태 지원) |
| 4 | TagChip, CountBadge | 직접 (span) |
| 5 | SegmentedControl | Radix ToggleGroup |
| 6 | Divider, Avatar, Tooltip | 직접(hr), Radix Avatar, Radix Tooltip |

**2단계 조합 요소**

| 순서 | 컴포넌트 | 바탕 |
|---|---|---|
| 7 | RailItem | IconButton + 라벨 |
| 8 | TagTreeItem | 직접 (재귀 구조는 화면에서 조립) |
| 9 | MemoListItem, MemoCard | Checkbox, TagChip |
| 10 | MemoTab, MemoMetaRow, SaveStatus | 직접 |
| 11 | MemoChip, AttachmentItem | 직접 |
| 12 | Menu, MenuItem, Select | Radix DropdownMenu, Radix Select |
| 13 | TagPicker (+Row, CreateRow) | Radix Popover + cmdk(검색·키보드 선택) |
| 14 | SearchHighlight, AiRecordItem | 직접 |

**3단계 피드백·AI 패널**

| 순서 | 컴포넌트 | 바탕 |
|---|---|---|
| 15 | Modal, FilterModal | Radix Dialog (삭제 확인은 AlertDialog) |
| 16 | Toast | sonner (Radix Toast보다 실행 취소 버튼·쌓임 처리가 간단) |
| 17 | InlineBanner, EmptyState, Skeleton | 직접 |
| 18 | PromptInput, FormatOptionButton/Group | 직접(textarea), Radix ToggleGroup |
| 19 | AiResultCard, AiRecommendationSection/Item | 앞의 것 조합 |
| 20 | AiDropZone | 직접 (드래그는 화면 단계에서 연결) |

Graph 관련(GraphCard, GraphControls 등)과 LoginGraphic, DotGrid는 컴포넌트 목록 문서 판단대로 해당 화면을 만들 때 같이 만든다.

### 3-3. 컴포넌트 하나를 만드는 방법

한 번에 한두 개씩. 매번 같은 프롬프트 틀을 쓴다.

> Button을 만들어줘. props는 docs/design/컴포넌트 목록.md의 Figma 이름 규칙 표를 따르고, 피그마 Components 페이지의 Button 컴포넌트를 get_design_context로 읽어서 크기·간격·색을 맞춰줘. 모든 variant × size × state 조합을 /dev/components에 나열해줘.

피그마 노드 ID를 알면 같이 주는 게 정확하다. Components 페이지에서 컴포넌트를 선택하고 "링크 복사"로 URL을 붙이면 된다.

### 3-4. 확인 방법

- **카탈로그 페이지** `/dev/components`: 컴포넌트마다 모든 variant·state를 나열하고 라이트/다크 토글. 피그마 Components 페이지와 나란히 놓고 눈으로 비교한다.
- **스크린샷 비교**: 단계(1·2·3)가 끝날 때 Claude Code에 Playwright로 카탈로그 스크린샷을 찍게 하고, Figma MCP `get_screenshot`으로 받은 피그마 컴포넌트와 비교해서 차이를 목록으로 받는다.
  > /dev/components를 Playwright로 라이트·다크 각각 스크린샷 찍고, 피그마 Components 페이지의 1단계 컴포넌트 스크린샷과 비교해서 크기·색·간격이 다른 곳을 표로 정리해줘.
- **키보드 확인**: Tab으로 이동했을 때 포커스 링(border/focus)이 보이는지, Modal에서 Esc로 닫히는지. Radix로 만든 컴포넌트는 대부분 이미 된다. 직접 만든 Button·TextField는 focus-visible 스타일을 빠뜨리기 쉬우니 따로 본다.

### 3단계 확인 (1·2·3단계 각각)

- [ ] 해당 단계 컴포넌트가 카탈로그에 전부 있고 모든 state가 보인다
- [ ] props 이름이 피그마 속성과 같다
- [ ] 코드에 hex 값, Tailwind 기본 색, 토큰 밖 간격이 없다
  > src/components에서 hex 색, gray-/slate- 같은 기본 팔레트, 토큰에 없는 간격 값을 grep으로 찾아줘.
- [ ] lint · tsc · build 통과, 커밋

---

## 4. 화면

### 4-1. 먼저 준비할 것

**mock 데이터**: `lib/types.ts`에 Memo, Tag(3단계 트리, 최상위 색 상속), AiRecord 타입을 기능 명세서 기준으로 정의하고, `mocks/`에 메모 20~30개, 태그 트리, AI 기록 몇 개를 만든다. 리포트·과제 시나리오(PRD 핵심 시나리오)에 맞는 내용으로 채워야 화면이 실제처럼 보인다.

**상태 바꿔 보기**: 화면 목록 문서의 상태(empty, loading, error, memo-limit ...)를 URL로 바로 볼 수 있게 한다. 예: `/memo/new?state=memo-limit`. 개발 모드에서만 동작하게 하고, 화면 오른쪽 아래에 상태 선택 드롭다운을 띄운다. 피그마의 `ME-01 메모 작성 / memo-limit` 프레임과 1:1로 대조할 수 있다.

### 4-2. 만드는 순서

| 순서 | 화면 | 이 순서인 이유 |
|---|---|---|
| 1 | AppShell (레일 + 사이드 패널 + AI 패널, 접힘 상태 포함) | 앱 화면 전부의 틀. 접힘 상태(sidebar-collapsed 등)도 여기서 해결된다 |
| 2 | ME-01 메모 작성 | 컴포넌트를 가장 많이 쓰고 AI 패널 상태가 다 들어 있다. 여기가 되면 나머지가 쉬워진다 |
| 3 | ML-01, ML-02 모든 메모 (목록·카드) | 검색·필터·선택 모드. ML-02에서 카드를 AI 패널로 드래그하는 동작 |
| 4 | MD-01 메모 상세 | 더보기 메뉴, 삭제 확인, not-found |
| 5 | AR-01, AR-02 AI 기록 | 목록·상세, 복사, 삭제된 메모 표시 |
| 6 | GR-01 그래프 | 가장 독립적이고 어려움. 라이브러리 선택이 필요해서 뒤로 뺐다 |
| 7 | AU-01, AU-02, ST-01 | 단순한 화면. 실제 로그인은 백엔드 단계에서 |
| 8 | LP-01 랜딩 | display 텍스트 스타일만 쓰는 별도 영역 |

### 4-3. 화면 하나를 만드는 방법

1. **계획**: Claude Code에서 Shift+Tab으로 plan 모드에 두고 시작한다.
   > ME-01 메모 작성 화면을 만들 거야. 피그마 sprint 1 페이지에서 ME-01 프레임들을 get_metadata로 찾고, default 프레임을 get_design_context로 읽어줘. 어떤 컴포넌트를 쓰고 어떤 걸 새로 만들어야 하는지, 기능 명세서의 IN-01~06, AI-01~07, AI-15 중 어디까지 이번에 구현할지 계획을 보여줘.
2. **default 상태 구현** → 피그마 스크린샷과 비교
3. **나머지 상태를 하나씩**: 화면 목록에 적힌 상태 순서대로. 상태마다 피그마 프레임과 비교
4. **동작 연결**: mock 데이터로 실제로 메모를 담고, 10개 제한이 걸리고, 생성 중 → 결과가 나오는 흐름까지
5. **커밋**

AI 결과는 이 단계에서 가짜다. `lib/data/ai.ts`에서 1~2초 기다렸다가 미리 써둔 결과를 돌려주고, `?state=error`일 땐 실패를 돌려준다.

### 4단계 확인 (화면마다)

- [ ] 화면 목록 문서의 모든 상태를 `?state=`로 볼 수 있고, 피그마 프레임과 비교했다
- [ ] 기능 명세서의 예외 처리(빈 프롬프트면 생성 버튼 비활성, 11번째 메모 담기 막힘, 실패 시 담은 메모 유지 등)가 실제로 동작한다
  > 기능 명세서에서 ME-01과 관련된 예외 처리 항목을 전부 뽑고, 지금 구현에서 각각 어떻게 동작하는지 표로 확인해줘.
- [ ] 다크 모드에서도 깨지지 않는다
- [ ] lint · tsc · build 통과, 커밋

---

## Claude Code를 쓸 때

- **단계가 바뀌면 `/clear`**: 이전 단계 대화가 쌓이면 맥락이 흐려진다. 필요한 건 CLAUDE.md와 docs/plan.md에 있으니 새로 시작해도 된다. 대신 CLAUDE.md의 "현재 단계"를 먼저 고친다.
- **한 번에 크게 맡기지 않기**: "컴포넌트 다 만들어줘"보다 "Button, IconButton 만들어줘"가 결과가 훨씬 정확하다. 확인할 양도 줄어든다.
- **피그마 링크를 같이 주기**: 노드 URL을 주면 MCP가 해당 프레임만 정확히 읽는다. 이름으로 찾게 하면 엉뚱한 프레임을 고를 때가 있다.
- **고친 규칙은 CLAUDE.md에**: 같은 지적을 두 번 하게 되면 그 내용을 CLAUDE.md에 한 줄 추가한다.

---

## 나중에 정할 것

지금 정하지 않아도 1~3단계는 진행된다. 아래 기본값으로 가다가 해당 단계에서 바꾸면 된다.

| 항목 | 기본값 | 다른 선택지 | 정할 시점 |
|---|---|---|---|
| 컴포넌트 확인 도구 | `/dev/components` 페이지 | Storybook. 설정 비용이 있지만 포트폴리오에서 컴포넌트를 따로 보여주기 좋다 | 3단계 시작 전 |
| spacing 표기 | 클래스 숫자 = px (`--spacing: 1px`) | Tailwind 기본(4px 배수, `p-4` = 16px). 다른 Tailwind 예제와 숫자가 같아지는 대신 피그마 숫자를 4로 나눠야 한다 | 2단계 |
| 그래프 라이브러리 | React Flow(노드를 카드 컴포넌트로 그리기 좋음) + d3-force(배치) | d3만으로 SVG 직접, react-force-graph | 4단계 6번 |
| 백엔드 (로그인·DB·AI) | 화면 완료 후 별도 플랜 | Supabase(구글 로그인 + DB가 한 번에) 같은 BaaS, 또는 Next.js API + 별도 DB | 4단계 끝난 뒤 |
| Code Connect | 안 함 | 피그마 Dev Mode에서 컴포넌트를 선택하면 실제 코드가 보이게 연결. 이름 규칙이 1:1이라 붙이기 쉽다 | 컴포넌트 완성 후 |
