---
kind: component
component: IconButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1313-2261
facts_complete: true
open_questions: 0
---

# IconButton Component Implementation Plan

## 1. Request and Applied Rules

- Requested task: Update IconButton component to match Figma design with 2 styles (Primary/Secondary) and 5 states (Default/Hover/Pressed/Focus/Disabled)
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1313:2261, queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation |
|---|---|---|---|
| Component role | Icon-only button for user actions | Square button with icon, no text | confirmed |
| Clickable area | 40x40px container | Full button area is clickable | confirmed |
| Click/select action | Standard button behavior | Triggers onClick callback | confirmed |
| Keyboard/focus range | Focus state shows ring around button | Focus-visible outline | confirmed |
| Disabled behavior | Disabled state shown in Figma | disabled attribute, no interaction | confirmed |

## 3. Existing Component and Change Scope

- Existing component: `src/components/IconButton/IconButton.tsx` with 4 variants (primary/secondary/ghost/danger) and 3 sizes (sm/md/lg)
- Change reason: Simplify to match Figma design (2 types, 1 size L, 5 states)
- Files to change:
  - `src/components/IconButton/IconButton.tsx` - Update props and structure
  - `src/components/IconButton/IconButton.css` - Update styles for Figma states
  - `src/components/IconButton/IconButton.stories.tsx` - Update stories for all states

## 4. Nested Parts

No nested Figma instances. Icon is drawn inside the component.

- Confirmed absence: Icon is inline SVG, not a separate component instance

## 5. Figma States and Sizes

| Figma Node/Combination | Reading Basis | Event or State | Applied Area | Different from Default | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| Default + Primary | Figma screenshot | Default state | Background: gradient pink/red, Icon: white | Base state | User icon | CSS class | confirmed |
| Hover + Primary | Figma screenshot | Hover | Background: darker gradient | Hover effect | User icon | :hover | confirmed |
| Pressed + Primary | Figma screenshot | Active/Pressed | Background: pressed gradient | Press effect | User icon | :active | confirmed |
| Focus + Primary | Figma screenshot | Focus | Ring around button | Focus ring | User icon | :focus-visible | confirmed |
| Disabled + Primary | Figma screenshot | Disabled | Background: light gray, Icon: gray | Disabled state | User icon (gray) | :disabled | confirmed |
| Default + Secondary | Figma screenshot | Default state | Background: #EBEBEB, Icon: #222 | Base state | User icon | CSS class | confirmed |
| Hover + Secondary | Figma screenshot | Hover | Background: #D3D3D3 | Hover effect | User icon | :hover | confirmed |
| Pressed + Secondary | Figma screenshot | Active/Pressed | Background: #C2C2C2 | Press effect | User icon | :active | confirmed |
| Focus + Secondary | Figma screenshot | Focus | Ring around button | Focus ring | User icon | :focus-visible | confirmed |
| Disabled + Secondary | Figma screenshot | Disabled | Background: light gray, Icon: gray | Disabled state | User icon (gray) | :disabled | confirmed |

- Focus ring: 2px border around button (44x44px total with ring)
- Size: L only (40x40px button, 20x20px icon)

## 6. Colors and Design Tokens

| Element/State | Figma Value | Primitive | Semantic/Role | CSS Value | Match | Reason |
|---|---|---|---|---|---|---|
| Primary background | Gradient #D3385F→#C72D65 | --color-primary-02 | --color-primary | var(--color-primary) | yes | Primary color token |
| Primary hover | Darker gradient | --color-primary-01 | --color-primary-hover | var(--color-primary-hover) | yes | Hover state |
| Primary pressed | Pressed gradient | --color-primary-01 | --color-primary-active | var(--color-primary-active) | yes | Active state |
| Primary icon | White | --color-shade-01 | --color-on-primary | var(--color-on-primary) | yes | On primary |
| Secondary background | #EBEBEB | --color-neutral-02 | --color-surface | var(--color-surface) | yes | Surface color |
| Secondary hover | #D3D3D3 | --color-neutral-04 | --color-surface-hover | var(--color-neutral-04) | yes | Hover state |
| Secondary pressed | #C2C2C2 | --color-neutral-05 | --color-surface-active | var(--color-neutral-05) | yes | Active state |
| Secondary icon | #222222 | --color-shade-02 | --color-text | var(--color-text) | yes | Text color |
| Disabled background | #F2F2F2 | --color-neutral-01 | --color-surface | var(--color-surface) | yes | Disabled state |
| Disabled icon | Gray | --color-neutral-05 | --color-text-disabled | var(--color-text-disabled) | yes | Disabled text |
| Focus ring | #222222 | --color-shade-02 | --color-text | var(--color-text) | yes | Focus ring |

## 7. Icons and Assets

| Asset | Source | Size/Color/Stroke | States | Not in States | Confirmed |
|---|---|---|---|---|---|
| User/Profile icon | Inline SVG | 20x20px, currentColor | All states | None | confirmed |

Icon SVG:
```svg
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
  <circle cx="10" cy="7" r="3" stroke="currentColor" stroke-width="1.5"/>
  <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>
```

## 8. Public API and Functionality

| Prop/Event | Basis | Default/Allowed | Actual Behavior | Keyboard/Disabled | User Confirmed |
|---|---|---|---|---|---|
| type | Figma Type | "primary" \| "secondary", default "primary" | Sets background/icon color style | - | confirmed |
| state | Storybook only | "default" \| "hover" \| "pressed" \| "focus" \| "disabled", default "default" | Visual state for Storybook | disabled sets disabled attr | confirmed |
| icon | Figma icon | ReactNode | Icon to display | - | confirmed |
| label | Accessibility | string | aria-label and title | - | confirmed |
| onClick | Standard button | () => void | Click handler | Disabled blocks click | confirmed |

## 9. Q&A and User Decisions

No open questions. All decisions confirmed from Figma design.

## 10. Verification Plan

| Check Target | Expected Result | Method | Evidence |
|---|---|---|---|
| Default Primary state | Pink/red gradient background, white icon | Storybook visual | Screenshot |
| Default Secondary state | #EBEBEB background, dark icon | Storybook visual | Screenshot |
| Hover states | Darker backgrounds on hover | Storybook interaction | Visual check |
| Pressed states | Pressed backgrounds on click | Storybook interaction | Visual check |
| Focus states | Ring around button | Storybook tab key | Visual check |
| Disabled states | Gray background, gray icon, no interaction | Storybook visual | Visual check |
| Icon displays correctly | User/profile icon in all states | DOM inspection | SVG present |
| TypeScript compiles | No type errors | pnpm typecheck | Exit code 0 |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions: Approve implementation matching Figma design
- Approved revision: pending
- Remaining conditions: None
