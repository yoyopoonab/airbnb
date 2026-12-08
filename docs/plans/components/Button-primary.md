---
kind: component
component: Button-primary
revision: 3
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=238-2153
facts_complete: true
open_questions: 0
scope_nodes: [238:2164, 238:2166, 238:2154, 238:2156, 238:2160, 238:2162, 238:2180, 238:2183, 238:2158, 238:2186, 238:2168, 238:2174]
---

# Button Primary 변형 업데이트 계획

> 기존 Button 컴포넌트의 variant="primary"를 Figma 디자인에 맞게 업데이트합니다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Primary Buttons (238:2153) 구현
- 읽은 공통 규칙: docs/ai-component-workflow.md v1.0
- Figma 파일·노드·조회 시점: Airbnb UI Kit / 238:2153 / 2026-11-19 09:56
- 대상 코드·토큰 기준 버전: tokens.css (gradient 토큰 포함)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Primary Buttons, variant="primary" | 기존 Button의 primary 변형 업데이트 | ✅ 확정 |
| 누를 수 있는 영역 | 전체 버튼 영역 | padding 포함 전체가 클릭 영역 | ✅ 확정 |
| 클릭/선택/열림 동작 | 표준 버튼 동작 | onClick 핸들러 실행 | ✅ 확정 |
| 키보드·포커스 범위 | Focus 상태: 528×55 (Full Width), 99×56 (Small) | 테두리 4px 포함, focus-visible로 표시 | ✅ 확정 |
| disabled 동작 | Disabled 상태: 배경 #DDDDDD | opacity 대신 배경색 변경, 클릭 차단 | ✅ 확정 |
| loading 동작 | Loading 상태: 3점 SVG 애니메이션 | 텍스트 대신 loading indicator 표시 | ✅ 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Button (variant="primary" 존재)
- 기존 props·stories에서 확인한 지원 범위: variant, size, hasIcon, disabled
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인에 맞게 primary 변형 업데이트
- 변경할 파일:
  - `src/components/Button/Button.tsx` (primary 변형 업데이트, loading 상태 추가)
  - `src/components/Button/Button.css` (gradient 배경, focus 스타일, loading 스타일)
  - `src/components/Button/Button.stories.tsx` (primary stories 업데이트)
- 승인된 변경에서 영향받는 기존 사용처: Button을 사용하는 모든 곳 (primary 변형만 영향)

## 4. Nested parts

Nested parts 없음 — Button은 단일 컴포넌트, loading SVG만 내부에 포함

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2164: Default, Full Width | facts 파일 | default | 전체 | gradient: --gradient-primary-buttons-5 | 없음 | variant="primary" size="full" | ✅ 확정 |
| 238:2166: Default, Small | facts 파일 | default | 전체 | gradient: --gradient-primary-buttons-6, 91×48 | 없음 | variant="primary" size="small" | ✅ 확정 |
| 238:2154: Hover, Full Width | facts 파일 | hover | 전체 | gradient: --gradient-primary-buttons-1 | 없음 | CSS :hover | ✅ 확정 |
| 238:2156: Hover, Small | facts 파일 | hover | 전체 | gradient: --gradient-primary-buttons-2 | 없음 | CSS :hover | ✅ 확정 |
| 238:2160: Pressed, Full Width | facts 파일 | active | 전체 | gradient: --gradient-primary-buttons-3, 488×47 | 없음 | CSS :active | ✅ 확정 |
| 238:2162: Pressed, Small | facts 파일 | active | 전체 | gradient: --gradient-primary-buttons-4 | 없음 | CSS :active | ✅ 확정 |
| 238:2180: Focus, Full Width | facts 파일 | focus | 전체 | border: #D3D3D3, bg: #222222, 528×55 | 없음 | CSS :focus-visible | ✅ 확정 |
| 238:2183: Focus, Small | facts 파일 | focus | 전체 | border: #D3D3D3, bg: #222222, 99×56 | 없음 | CSS :focus-visible | ✅ 확정 |
| 238:2158: Disabled, Small | facts 파일 | disabled | 전체 | bg: #DDDDDD, 91×48 | 없음 | disabled prop | ✅ 확정 |
| 238:2186: Disabled, Full Width | facts 파일 | disabled | 전체 | bg: #DDDDDD | 없음 | disabled prop | ✅ 확정 |
| 238:2168: Loading, Full Width | facts 파일 | loading | 전체 | bg: #DDDDDD, 3점 SVG, 520×47 | loading SVG | loading prop | ✅ 확정 |
| 238:2174: Loading, Small | facts 파일 | loading | 전체 | bg: #DDDDDD, 3점 SVG, 84×48 | loading SVG | loading prop | ✅ 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 버튼 전체 + 테두리 4px (528×55, 99×56)
- Figma에 실제로 없는 상태·조합: Icon=On 변형 (이번 범위에서 제외)
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Default bg (Full Width) | gradient | N/A | N/A | var(--gradient-primary-buttons-5) | ✅ gradient 토큰 | 없음 |
| Default bg (Small) | gradient | N/A | N/A | var(--gradient-primary-buttons-6) | ✅ gradient 토큰 | 없음 |
| Hover bg (Full Width) | gradient | N/A | N/A | var(--gradient-primary-buttons-1) | ✅ gradient 토큰 | 없음 |
| Hover bg (Small) | gradient | N/A | N/A | var(--gradient-primary-buttons-2) | ✅ gradient 토큰 | 없음 |
| Pressed bg (Full Width) | gradient | N/A | N/A | var(--gradient-primary-buttons-3) | ✅ gradient 토큰 | 없음 |
| Pressed bg (Small) | gradient | N/A | N/A | var(--gradient-primary-buttons-4) | ✅ gradient 토큰 | 없음 |
| Focus bg | #222222 | shade-02 | text | var(--color-text) | ✅ 일치 | 배경으로 사용 |
| Focus border | #D3D3D3 | neutral-04 | N/A | #D3D3D3 | ⚠️ 새 매핑 필요 | border-focused 역할 제안 |
| Disabled bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 배경으로 사용 |
| Loading bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✅ 일치 | 배경으로 사용 |
| Text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✅ 일치 | 없음 |
| Loading SVG circles | #EBEBEB, #FFFFFF | neutral-02, shade-01 | N/A | 직접 사용 | ✅ 로딩 인디케이터 | 없음 |

## 7. 구현 계획

### Props 업데이트
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'tertiary';
  size?: 'full' | 'small' | 'medium' | 'large';  // 'full' 추가
  disabled?: boolean;
  loading?: boolean;  // 새로 추가
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}
```

### CSS 구조
- `.ds-button--primary` — gradient 배경 (--gradient-primary-buttons-5)
- `.ds-button--primary.ds-button--full` — Full Width 크기
- `.ds-button--primary.ds-button--small` — Small 크기
- `.ds-button--primary:hover:not(:disabled):not(.ds-button--loading)` — hover gradient
- `.ds-button--primary:active:not(:disabled):not(.ds-button--loading)` — pressed gradient
- `.ds-button--primary:focus-visible` — focus 스타일 (border, bg 변경)
- `.ds-button--primary:disabled` — disabled 스타일
- `.ds-button--primary.ds-button--loading` — loading 스타일

### Loading SVG
- 3개 원 (#EBEBEB, #FFFFFF, #FFFFFF)
- 애니메이션: opacity fade (순차적)

### Storybook Stories
- Primary (Default, Hover, Pressed, Focus, Disabled, Loading)
- Primary Sizes (Full Width, Small)
- Primary Matrix (모든 상태 × 크기)

## 8. 검토

- 모든 상태가 Figma gradient 토큰을 사용
- Focus 상태: 테두리 #D3D3D3 (새 토큰 필요 없이 직접 사용)
- Loading 상태: 3점 SVG 애니메이션
- 접근성: focus-visible, disabled 상태 유지
- 기존 Button API 호환성 유지 (variant, size, disabled)
