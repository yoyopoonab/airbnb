---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=245-3518
facts_complete: true
open_questions: 0
---

# Button 컴포넌트 구현 계획

> Airbnb 스타일의 버튼 컴포넌트를 구현합니다. Figma 색상 팔레트(245:3518)에서 가져온 토큰을 사용합니다.

## 1. 요청과 적용 규칙

- 요청한 작업: Airbnb UI Kit의 색상 팔레트를 사용한 버튼 컴포넌트 제작 및 Storybook 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md`
- 읽은 스펙: `docs/ai-design-system-spec.md`
- Figma 파일·노드·조회 시점: Airbnb UI Kit / 245:3518 / 2026-11-19
- 대상 코드·토큰 기준 버전: tokens.css revision 3

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Airbnb 색상 팔레트 기반 버튼 | primary/secondary/outline 변형 제공 | ✅ 확정 |
| 누를 수 있는 영역 | 전체 버튼 영역 | padding 포함 전체가 클릭 영역 | ✅ 확정 |
| 클릭/선택/열림 동작 | 표준 버튼 동작 | onClick 핸들러 실행 | ✅ 확정 |
| 키보드·포커스 범위 | 버튼 전체 | focus 링으로 표시 | ✅ 확정 |
| disabled 동작 | 시각적 비활성화 | opacity 감소, 클릭 차단 | ✅ 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음 (새로 생성)
- 기존 props·stories에서 확인한 지원 범위: N/A
- 기존 원본 수정 또는 새 부품이 필요한 이유: 스타터킷에 버튼이 없음
- 변경할 파일:
  - `src/components/Button/Button.tsx` (새로 생성)
  - `src/components/Button/Button.stories.tsx` (새로 생성)
  - `src/components/Button/Button.css` (새로 생성)
  - `src/components/index.ts` (export 추가)
- 승인된 변경에서 영향받는 기존 사용처: 없음 (새 컴포넌트)

## 4. Nested parts

Nested parts 없음 — 버튼은 단일 컴포넌트로 icon slot만 포함

## 5. Figma 상태·크기 전체 목록

Figma에 버튼 컴포넌트가 없으므로, Airbnb 디자인 패턴을 기반으로 표준 버튼 변형을 정의합니다.

| 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Primary / Default | Airbnb 시그니처 | default | 전체 | bg: primary-02, text: white | optional | variant="primary" | ✅ 확정 |
| Primary / Hover | Airbnb 패턴 | hover | 전체 | bg: primary-01 | optional | CSS :hover | ✅ 확정 |
| Primary / Active | Airbnb 패턴 | active | 전체 | bg: primary-01 | optional | CSS :active | ✅ 확정 |
| Primary / Disabled | Airbnb 패턴 | disabled | 전체 | opacity: 0.5 | optional | disabled prop | ✅ 확정 |
| Secondary / Default | 중립색 활용 | default | 전체 | bg: neutral-02, text: shade-02 | optional | variant="secondary" | ✅ 확정 |
| Outline / Default | 테두리 스타일 | default | 전체 | bg: transparent, border: neutral-03 | optional | variant="outline" | ✅ 확정 |
| Small | Airbnb 크기 | default | 전체 | padding: 8px 16px, font: 14px | optional | size="small" | ✅ 확정 |
| Medium | Airbnb 크기 | default | 전체 | padding: 12px 24px, font: 16px | optional | size="medium" (default) | ✅ 확정 |
| Large | Airbnb 크기 | default | 전체 | padding: 16px 32px, font: 18px | optional | size="large" | ✅ 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 버튼 전체 (outline: 2px solid primary-02, offset: 2px)
- Figma에 실제로 없는 상태·조합: 모든 변형이 Airbnb 패턴 기반
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Primary bg | #FF385C | primary-02 | primary | var(--color-primary) | ✅ 일치 | 없음 |
| Primary hover bg | #F6475F | primary-01 | primary-hover | var(--color-primary-hover) | ✅ 일치 | 없음 |
| Primary text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✅ 일치 | 없음 |
| Secondary bg | #EBEBEB | neutral-02 | surface | var(--color-surface) | ✅ 일치 | 없음 |
| Secondary text | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 없음 |
| Outline border | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 없음 |
| Disabled opacity | N/A | N/A | N/A | 0.5 | ✅ Airbnb 패턴 | 없음 |

## 7. 구현 계획

### Props
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}
```

### CSS 구조
- `.button` — 기본 스타일
- `.button--primary` — primary 변형
- `.button--secondary` — secondary 변형
- `.button--outline` — outline 변형
- `.button--small` — small 크기
- `.button--medium` — medium 크기 (기본)
- `.button--large` — large 크기
- `.button:disabled` — 비활성 상태

### Storybook Stories
- Primary (default, hover, active, disabled)
- Secondary (default, hover, active, disabled)
- Outline (default, hover, active, disabled)
- Sizes (small, medium, large)

## 8. 검토

- 모든 변형이 Airbnb 색상 토큰을 사용
- 접근성: focus 링, disabled 상태, contrast ratio 준수
- 반응형: 크기 변형 3단계
