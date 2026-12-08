---
kind: component
component: Tooltip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1335-6263
facts_complete: true
open_questions: 0
---

# Tooltip Component Implementation Plan

## 1. Request and Applied Rules

- Requested task: Implement Tooltip component as a dropdown menu with 3 items and 3 states
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1335:6263, queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation |
|---|---|---|---|
| Component role | Dropdown menu with items | Tooltip showing menu options | confirmed |
| Content | 3 text items | Configurable via props | confirmed |
| Click/select action | Menu item selection | onClick callback per item | confirmed |
| Arrow/pointer | Top center arrow | Decorative SVG | confirmed |

## 3. Existing Component and Change Scope

- Existing component: None (new component)
- Files to create:
  - `src/components/Tooltip/Tooltip.tsx` - Component
  - `src/components/Tooltip/Tooltip.css` - Styles
  - `src/components/Tooltip/Tooltip.stories.tsx` - Stories
  - `src/components/Tooltip/index.ts` - Export

## 4. Nested Parts

No nested Figma instances. The SVG is the tooltip container with arrow.

- Confirmed absence: No nested component instances

## 5. Figma States and Sizes

| Figma Node/Combination | Reading Basis | Event or State | Applied Area | Different from Default | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|
| Default + Medium | Figma screenshot | Default state | White background, gray border | Base state | CSS class | confirmed |
| Hover + Medium | Figma screenshot | Hover | Background: #EBEBEB | Hover effect on item | :hover | confirmed |
| Pressed + Medium | Figma screenshot | Active/Pressed | Background: #DDDDDD | Press effect on item | :active | confirmed |

- Size: 178×135px
- Items: 3 text items with 17px gap

## 6. Colors and Design Tokens

| Element/State | Figma Value | Primitive | Semantic/Role | CSS Value | Match | Reason |
|---|---|---|---|---|---|---|
| Tooltip background | White | --color-shade-01 | --color-bg | var(--color-bg) | yes | Background |
| Tooltip border | #D3D3D3 | --color-neutral-04 | --color-border | var(--color-border) | yes | Border |
| Item text | Black | --color-shade-02 | --color-text | var(--color-text) | yes | Text color |
| Hover background | #EBEBEB | --color-neutral-02 | --color-neutral-02 | var(--color-neutral-02) | yes | Hover state |
| Pressed background | #DDDDDD | --color-neutral-03 | --color-neutral-03 | var(--color-neutral-03) | yes | Active state |

## 7. Icons and Assets

| Asset | Source | Size/Color/Stroke | States | Not in States | Confirmed |
|---|---|---|---|---|---|
| Tooltip container SVG | Figma | 178×135px, white fill, #D3D3D3 stroke | All states | None | confirmed |

The SVG contains the rounded rectangle with arrow pointer on top.

## 8. Public API and Functionality

| Prop/Event | Basis | Default/Allowed | Actual Behavior | Keyboard/Disabled | User Confirmed |
|---|---|---|---|---|---|
| items | User request | string[], default ["Traveler's Stories", "Travel Stories", "Travel Games"] | Menu items to display | - | confirmed |
| onItemClick | Standard | (index: number) => void | Click handler for items | - | confirmed |
| className | Standard | string | Additional CSS class | - | confirmed |

## 9. Q&A and User Decisions

No open questions. All decisions confirmed from Figma design.

## 10. Verification Plan

| Check Target | Expected Result | Method | Evidence |
|---|---|---|---|
| Default state | White background, gray border, arrow on top | Storybook visual | Screenshot |
| Hover state | #EBEBEB background on hovered item | Storybook interaction | Visual check |
| Pressed state | #DDDDDD background on pressed item | Storybook interaction | Visual check |
| 3 menu items | Traveler's Stories, Travel Stories, Travel Games | Storybook visual | Text present |
| TypeScript compiles | No type errors | pnpm typecheck | Exit code 0 |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions: Approve implementation matching Figma design
- Approved revision: pending
- Remaining conditions: None
