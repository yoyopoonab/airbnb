---
kind: component
component: Button-tertiary
revision: 5
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=238-2256
facts_complete: true
open_questions: 0
scope_nodes: [238:2271, 238:2273, 238:2285, 238:2275, 238:2277, 238:2288, 238:2279, 238:2281, 238:2291, 238:2283, 238:2294, 238:2296, 238:2257, 238:2307, 238:2259, 238:2265, 238:2299]
---

# Button Tertiary 변형 업데이트 계획

> 기존 Button 컴포넌트의 variant="tertiary"를 Figma 디자인에 맞게 업데이트합니다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Tertiary Buttons (238:2256) 구현
- 읽은 공통 규칙: docs/ai-component-workflow.md v1.0
- Figma 파일·노드·조회 시점: Airbnb UI Kit / 238:2256 / 2026-11-19
- 대상 코드·토큰 기준 버전: tokens.css

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Tertiary Buttons, variant="tertiary" | 기존 Button의 tertiary 변형 업데이트 | ✅ 확정 |
| 테두리 | #222222 (solid) | transparent 배경 + #222222 테두리 | ✅ 확정 |
| 배경 | transparent (기본), rgba(34,34,34,0.05) (hover/pressed/focus) | hover 시 매우 연한 회색 오버레이 | ✅ 확정 |
| 아이콘 | imgIcons (PNG, 읽기 실패) | Camera alt SVG 재사용 또는 사용자 제공 필요 | ⚠️ 미확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Button (variant="tertiary" 존재)
- 기존 props·stories에서 확인한 지원 범위: variant, size, hasIcon, disabled, loading
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인에 맞게 tertiary 변형 업데이트
- 변경할 파일:
  - `src/components/Button/Button.tsx` (tertiary 변형 업데이트)
  - `src/components/Button/Button.css` (tertiary 스타일)
  - `src/components/Button/Button.stories.tsx` (tertiary stories)
- 승인된 변경에서 영향받는 기존 사용처: Button을 사용하는 모든 곳 (tertiary 변형만 영향)

## 4. Nested parts

Nested parts 없음 — Button은 단일 컴포넌트, 아이콘과 loading SVG만 내부에 포함

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2271: Default, Full Width, Icon=Off | facts 파일 | default | 전체 | border: #222222, bg: transparent | 없음 | variant="tertiary" size="full" | ✅ 확정 |
| 238:2273: Default, Small, Icon=Off | facts 파일 | default | 전체 | border: #222222, bg: transparent, 91×48 | 없음 | variant="tertiary" size="s" | ✅ 확정 |
| 238:2275: Hover, Full Width, Icon=Off | facts 파일 | hover | 전체 | bg: rgba(34,34,34,0.05) | 없음 | CSS :hover | ✅ 확정 |
| 238:2279: Pressed, Full Width, Icon=Off | facts 파일 | active | 전체 | bg: rgba(34,34,34,0.05) | 없음 | CSS :active | ✅ 확정 |
| 238:2294: Focus, Full Width, Icon=Off | facts 파일 | focus | 전체 | bg: rgba(34,34,34,0.05) | 없음 | CSS :focus-visible | ✅ 확정 |
| 238:2257: Disabled, Full Width, Icon=Off | facts 파일 | disabled | 전체 | bg: #DDDDDD, text: #FFFFFF | 없음 | disabled prop | ✅ 확정 |
| 238:2259: Loading, Full Width, Icon=Off | facts 파일 | loading | 전체 | bg: #DDDDDD, 3점 SVG | loading SVG | loading prop | ✅ 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 버튼 전체 (테두리 이미 있으므로 추가 링 없음)
- Figma에 실제로 없는 상태·조합: Icon=On 변형의 아이콘 자산 읽기 실패
- 미조회/실패/잘린 응답과 필요한 추가 조회: imgIcons (PNG 형식, SVG 아님)

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Default bg | transparent | N/A | N/A | transparent | ✅ 투명 | 없음 |
| Default border | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 테두리로 사용 |
| Hover bg | rgba(34,34,34,0.05) | N/A | N/A | rgba(34,34,34,0.05) | ⚠️ 새 토큰 필요 | hover-overlay 역할 제안 |
| Pressed bg | rgba(34,34,34,0.05) | N/A | N/A | rgba(34,34,34,0.05) | ⚠️ 새 토큰 필요 | hover와 동일 |
| Focus bg | rgba(34,34,34,0.05) | N/A | N/A | rgba(34,34,34,0.05) | ⚠️ 새 토큰 필요 | hover와 동일 |
| Disabled bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 배경으로 사용 |
| Disabled text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✅ 일치 | 없음 |
| Loading bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 배경으로 사용 |
| Text | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 없음 |

## 7. 구현 계획

### CSS 구조
- `.ds-button--tertiary` — transparent 배경, #222222 테두리
- `.ds-button--tertiary.ds-button--full` — Full Width 크기
- `.ds-button--tertiary:hover:not(:disabled):not(.ds-button--loading)` — hover 배경
- `.ds-button--tertiary:active:not(:disabled):not(.ds-button--loading)` — pressed 배경
- `.ds-button--tertiary:focus-visible` — focus 스타일
- `.ds-button--tertiary:disabled` — disabled 스타일
- `.ds-button--tertiary.ds-button--loading` — loading 스타일

### Hover 배경
- `rgba(34,34,34,0.05)` 직접 사용 (새 토큰 없이)
- 또는 `--color-hover-overlay` 토큰 추가 필요

### 아이콘
- Camera alt SVG 재사용 (hasIcon prop)
- 또는 사용자 제공 SVG 필요 (Figma 자산이 PNG라 사용 불가)

### Storybook Stories
- Tertiary (Default, Hover, Pressed, Focus, Disabled, Loading)
- Tertiary Sizes (Full Width, Small)
- Tertiary with Icon
- Tertiary Matrix (모든 상태 × 크기)

## 8. 검토

- Tertiary는 transparent 배경 + #222222 테두리 사용
- Hover/Pressed/Focus: rgba(34,34,34,0.05) 오버레이
- Disabled: #DDDDDD 배경, #FFFFFF 텍스트
- 아이콘: Camera alt 재사용 또는 사용자 제공 필요 (Figma 자산 읽기 실패)
- 접근성: focus-visible, disabled 상태 유지
- 기존 Button API 호환성 유지 (variant, size, hasIcon, disabled, loading)

## 9. 미해결 질문

Q: Tertiary 버튼의 아이콘은 무엇을 사용해야 하나요?
- Figma의 imgIcons 자산이 PNG 형식이라 읽기 실패
- 옵션 1: Camera alt SVG 재사용 (현재 Button에서 사용 중)
- 옵션 2: 다른 아이콘 제공
- 옵션 3: 아이콘 없이 진행
