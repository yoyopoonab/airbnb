---
kind: component
component: Button-secondary
revision: 4
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=238-2188
facts_complete: true
open_questions: 0
scope_nodes: [238:2189, 238:2203, 238:2223, 238:2191, 238:2209, 238:2225, 238:2193, 238:2215, 238:2227, 238:2237, 238:2240, 238:2253, 238:2195, 238:2221, 238:2229, 238:2197, 238:2231, 238:2247]
---

# Button Secondary 변형 업데이트 계획

> 기존 Button 컴포넌트의 variant="secondary"를 Figma 디자인에 맞게 업데이트합니다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Secondary Buttons (238:2188) 구현
- 읽은 공통 규칙: docs/ai-component-workflow.md v1.0
- Figma 파일·노드·조회 시점: Airbnb UI Kit / 238:2188 / 2026-11-19
- 대상 코드·토큰 기준 버전: tokens.css

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Secondary Buttons, variant="secondary" | 기존 Button의 secondary 변형 업데이트 | ✅ 확정 |
| 배경 | #222222 (solid) | Primary와 달리 gradient 없이 solid 배경 | ✅ 확정 |
| 아이콘 | Camera alt (16×16, 흰색) | Icon=On일 때만 표시, hasIcon prop으로 제어 | ✅ 확정 |
| Focus | 테두리 #D3D3D3, 배경 #222222 | Primary와 동일한 focus 스타일 | ✅ 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Button (variant="secondary" 존재)
- 기존 props·stories에서 확인한 지원 범위: variant, size, hasIcon, disabled, loading
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인에 맞게 secondary 변형 업데이트
- 변경할 파일:
  - `src/components/Button/Button.tsx` (secondary 변형 업데이트)
  - `src/components/Button/Button.css` (secondary 스타일)
  - `src/components/Button/Button.stories.tsx` (secondary stories)
- 승인된 변경에서 영향받는 기존 사용처: Button을 사용하는 모든 곳 (secondary 변형만 영향)

## 4. Nested parts

Nested parts 없음 — Button은 단일 컴포넌트, 아이콘과 loading SVG만 내부에 포함

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2189: Default, Full Width, Icon=Off | facts 파일 | default | 전체 | bg: #222222 | 없음 | variant="secondary" size="full" | ✅ 확정 |
| 238:2203: Default, Full Width, Icon=On | facts 파일 | default | 전체 | bg: #222222, Camera alt | 있음 | variant="secondary" hasIcon | ✅ 확정 |
| 238:2223: Default, Small, Icon=Off | facts 파일 | default | 전체 | bg: #222222, 91×48 | 없음 | variant="secondary" size="s" | ✅ 확정 |
| 238:2191: Hover, Full Width, Icon=Off | facts 파일 | hover | 전체 | bg: #222222 (변화 없음) | 없음 | CSS :hover | ✅ 확정 |
| 238:2193: Pressed, Full Width, Icon=Off | facts 파일 | active | 전체 | bg: #222222 (변화 없음) | 없음 | CSS :active | ✅ 확정 |
| 238:2237: Focus, Full Width, Icon=Off | facts 파일 | focus | 전체 | border: #D3D3D3, bg: #222222 | 없음 | CSS :focus-visible | ✅ 확정 |
| 238:2195: Disabled, Full Width, Icon=Off | facts 파일 | disabled | 전체 | bg: #DDDDDD | 없음 | disabled prop | ✅ 확정 |
| 238:2197: Loading, Full Width, Icon=Off | facts 파일 | loading | 전체 | bg: #DDDDDD, 3점 SVG | loading SVG | loading prop | ✅ 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 버튼 전체 + 테두리 4px (528×55, 99×56)
- Figma에 실제로 없는 상태·조합: Hover/Pressed 상태별 배경 변화 없음 (solid 유지)
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Default bg | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 배경으로 사용 |
| Hover bg | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 변화 없음 |
| Pressed bg | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 변화 없음 |
| Focus bg | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 변화 없음 |
| Focus border | #D3D3D3 | neutral-04 | N/A | #D3D3D3 | ⚠️ 새 매핑 필요 | Primary와 동일 |
| Disabled bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 배경으로 사용 |
| Loading bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 배경으로 사용 |
| Text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✅ 일치 | 없음 |
| Icon | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✅ 일치 | currentColor 사용 |

## 7. 구현 계획

### CSS 구조
- `.ds-button--secondary` — solid 배경 (#222222)
- `.ds-button--secondary.ds-button--full` — Full Width 크기
- `.ds-button--secondary:hover:not(:disabled):not(.ds-button--loading)` — hover (배경 변화 없음)
- `.ds-button--secondary:active:not(:disabled):not(.ds-button--loading)` — pressed (배경 변화 없음)
- `.ds-button--secondary:focus-visible` — focus 스타일 (border, bg)
- `.ds-button--secondary:disabled` — disabled 스타일
- `.ds-button--secondary.ds-button--loading` — loading 스타일

### 아이콘
- Camera alt SVG (16×16, 흰색)
- hasIcon prop으로 제어
- currentColor 사용하여 텍스트 색상 따라감

### Storybook Stories
- Secondary (Default, Hover, Pressed, Focus, Disabled, Loading)
- Secondary Sizes (Full Width, Small)
- Secondary with Icon
- Secondary Matrix (모든 상태 × 크기 × 아이콘)

## 8. 검토

- Secondary는 solid 배경 사용 (gradient 없음)
- Focus 상태: Primary와 동일한 스타일 (border #D3D3D3, bg #222222)
- 아이콘: Camera alt SVG, currentColor 사용
- 접근성: focus-visible, disabled 상태 유지
- 기존 Button API 호환성 유지 (variant, size, hasIcon, disabled, loading)
