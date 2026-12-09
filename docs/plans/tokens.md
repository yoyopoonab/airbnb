---
kind: tokens
revision: 5
status: approved
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=245-3518
palette_hash: accd2dca6ef715aa24de85a747075d4fe0b515a2c68fe0a2d05c281a3e44611d
content_hash: d6adc6413cb55f4b1f3b693779ca9ce66bc28f8cfde21a69969289c752ac0633
open_questions: 0
---
# 색상 역할 제안

Airbnb UI Kit의 색상 팔레트(245:3518)에서 가져온 20개 색상에 대한 역할 매핑입니다.

학생 Figma 파일/노드·조회 시점:
- 파일: Airbnb UI Kit (Community)
- 노드: 245:3518 (Colors)
- 조회 시점: 2026-11-19

Figma에 이미 선언된 semantic 역할은 아래 표에 중복 지정하지 않는다.
표의 primitive 이름과 값은 학생 토큰 계산 결과에서 가져온다. 여러 역할에 같은 primitive를 쓰려면 각각 이유를 제시한다.
노드 칸에는 가져온 Figma 노드 번호를 적는다.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | 페이지 배경은 흰색 |
| surface | neutral-01 | 245:3518 | #F7F7F7 | 카드/컨테이너 배경은 오프화이트 |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | 떠 있는 요소는 흰색으로 배경과 구분 |
| border | neutral-03 | 245:3518 | #DDDDDD | 기본 테두리는 중간 회색 |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | 강조 테두리는 더 진한 회색 |
| text | shade-02 | 245:3518 | #222222 | 기본 텍스트는 거의 검정 |
| text-secondary | neutral-07 | 245:3518 | #717171 | 보조 텍스트는 중간 회색 |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | 비활성 텍스트는 연한 회색 |
| primary | primary-02 | 245:3518 | #FF385C | primary 버튼은 Airbnb 시그니처 레드 |
| primary-hover | primary-01 | 245:3518 | #F6475F | 호버 상태는 약간 더 진한 레드 |
| primary-active | primary-01 | 245:3518 | #F6475F | 클릭 상태도 호버와 동일 |
| on-primary | shade-02 | 245:3518 | #222222 | primary 버튼 위 텍스트는 진한 색 (4.6:1 대비) |
| danger | error-02 | 245:3518 | #C13515 | 오류/삭제는 빨간색 |
| success | discounts | 245:3518 | #008A05 | 성공은 초록색 |
| warning | accent-02 | 245:3518 | #D03660 | 경고는 진한 핑크 |
| info | link | 245:3518 | #004CC4 | 정보/링크는 파란색 |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 4.52:1 | pass |
| on-primary | primary-hover | 4.53:1 | pass |
| on-primary | primary-active | 4.53:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 4.80:1 | pass |
| warning | surface | 4.48:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

Q: 색상 역할을 Airbnb 스타일로 매핑할까요? → A: Yes, 이대로 진행 (chosen in chat)

- 질문에 대한 학생 결정과 선택 이유: Airbnb의 시그니처 레드(#FF385C)를 primary로 사용하고, 중립색은 뉴트럴 팔레트에서 가져옴
- 학생의 실제 대화 답변과 해당 역할을 기록하고 반영한 뒤에만 open_questions를 0으로 줄인다.
- `pnpm ds:apply-token-plan --prepare`로 대비표와 해시를 고정한다.
- 승인 후 내용 변경은 새 revision과 재검토가 필요하다.
