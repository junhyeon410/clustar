@AGENTS.md

# CLUSTAR

여러 곳에 흩어진 메모를 모아 AI로 결과물을 만드는 메모 웹앱. 데스크톱 웹 우선.
기획·디자인 기준 문서는 docs/design/에 있다. 문서와 코드가 다르면 문서를 따르고, 피그마와 문서가 다르면 피그마가 기준이다.

## 스택
Next.js (App Router), TypeScript, Tailwind CSS v4, Radix UI(radix-ui 패키지), cva, Pretendard
shadcn/ui는 쓰지 않는다. shadcn 명령어나 shadcn 스타일 코드를 가져오지 않는다
피그마 파일 키: Lu1cqv0jmyPlbaHR6jxKbQ (Figma MCP 연결됨)

## 현재 단계
3. 컴포넌트  (플랜: docs/plan.md)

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
- 아이콘 크기는 16·20·24만 (예외: TagChip·MemoChip 삭제 아이콘 12·14, Checkbox 체크 표시·SaveStatus 아이콘 14, 피그마 기준). 색은 currentColor로 받고 부모에서 text-icon-* 로 칠한다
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
- 그림자는 get_design_context의 drop-shadow() 값(흐림이 절반)을 옮기지 않는다. 피그마 노드의 effects(radius = box-shadow blur)를 확인하고 shadow-* 토큰을 쓴다
- 작업이 끝나면 npm run lint, npx tsc --noEmit, npm run build 를 돌리고 결과를 알려준다
- 단계 하나가 끝날 때마다 커밋한다. 메시지는 한국어로 짧게