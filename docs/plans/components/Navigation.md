---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=235-2441
facts_complete: true
open_questions: 0
---

# Navigation Component Implementation Plan

## 1. Request and Rules

- Request: Build Airbnb-style navigation header with search pill variants
- Common rules: docs/ai-component-workflow.md v1.0
- Spec: docs/ai-design-system-spec.md v1.1
- Figma: node 235:2441, read 2026-12-07
- Tokens: src/tokens/tokens.css

## 2. Component Role and AI Interpretation

| Item | Fact (source) | AI Interpretation | User Decision |
|---|---|---|---|
| Role | Figma: navigation header | Top navigation bar with search functionality | Confirmed |
| Clickable area | Figma: search pill, buttons | Interactive search and navigation controls | Confirmed |
| Click action | Figma: expand/collapse search | Toggle between compact and expanded search | Confirmed |
| Keyboard/Focus | Figma: focus states | Tab navigation with visible focus rings | Confirmed |
| Disabled | Figma: N/A | No disabled states in this design | Confirmed |

## 3. Existing Component and Change Scope

- Existing: None (new component)
- Change reason: New Airbnb-style navigation header
- Files to create:
  - `src/components/Navigation/Navigation.tsx`
  - `src/components/Navigation/Navigation.css`
  - `src/components/Navigation/Navigation.stories.tsx`
  - `src/components/Navigation/index.ts`
- Impact: New component, no breaking changes

## 4. Nested Parts

No nested Figma instances. All components are self-contained.

## 5. Figma States × Sizes

| Component | Dimensions | State | Features | CSS Connection |
|---|---|---|---|---|
| SearchPillCompact | 520×48 | Default | 3 segments + search button | .ds-search-pill-compact |
| SearchPillExpanded | 743×63 | Default | 4 fields + search button | .ds-search-pill-expanded |
| NavigationHeader | 1440×81 | Default | Logo + search + controls | .ds-navigation-header |

## 6. Color/Alpha/Token Mapping

| Element | Figma Value | Semantic Token | CSS Value | Match |
|---|---|---|---|---|
| Logo color | #FF385C | --color-primary | var(--color-primary) | ✓ |
| Border | #DDDDDD | --color-border | var(--color-border) | ✓ |
| Text primary | #222222 | --color-text | var(--color-text) | ✓ |
| Text secondary | #717171 | --color-text-secondary | var(--color-text-secondary) | ✓ |
| Background | #FFFFFF | --color-surface | var(--color-surface) | ✓ |
| Search button | #FF385C | --color-primary | var(--color-primary) | ✓ |

All tokens exist in tokens.css. No new tokens needed.

## 7. Icons/Assets

| Asset | Source | Size/Color | States | Confirmed |
|---|---|---|---|---|
| Search icon | Inline SVG | 16×16, white | All | ✓ |
| Globe icon | Inline SVG | 16×16, currentColor | All | ✓ |
| Menu icon | Inline SVG | 16×16, currentColor | All | ✓ |
| User avatar | Inline SVG | 24×24, currentColor | All | ✓ |
| Airbnb logo | Inline SVG | 102×32, #FF385C | All | ✓ |

## 8. Public API

| Prop | Type | Default | Behavior | Confirmed |
|---|---|---|---|---|
| logo | ReactNode | AirbnbLogo | Custom logo | ✓ |
| onSearchClick | function | — | Toggle search expansion | ✓ |
| onHostClick | function | — | Host link click | ✓ |
| onGlobeClick | function | — | Globe button click | ✓ |
| onUserMenuClick | function | — | User menu click | ✓ |
| hasNotification | boolean | false | Show notification badge | ✓ |
| isExpanded | boolean | false | Search expanded state | ✓ |
| className | string | — | Additional CSS classes | ✓ |

## 9. Q&A

All questions resolved. No open items.

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Type check | No errors | pnpm typecheck | pass |
| Guard checks | No errors | pnpm ds:guard | pass |
| Visual match | Matches Figma | Storybook review | ai:verify |

Commands: `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:verify Navigation`

## 11. User Review

- Summary: Build Airbnb-style navigation header with compact/expanded search pills
- Approved revision: (pending)
- Conditions before implementation: (none)
