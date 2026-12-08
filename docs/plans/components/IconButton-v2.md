---
kind: component
component: IconButton-v2
revision: 3
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1336-7236
facts_complete: true
open_questions: 0
---

# IconButton Component Update Plan (Revision 2)

## 1. Request and Applied Rules

- Requested task: Update IconButton to support multiple icons (Heart, Arrow, Chevron Left, Chevron Right) and Favourited state
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1336:7236, queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation |
|---|---|---|---|
| Component role | Icon-only button for various actions | Square button with configurable icon | confirmed |
| Clickable area | 32x32px (L) or 24x24px (S) container | Full button area is clickable | confirmed |
| Click/select action | Standard button behavior | Triggers onClick callback | confirmed |
| Keyboard/focus range | Focus state shows ring around button | Focus-visible outline | confirmed |
| Disabled behavior | Disabled state shown in Figma | disabled attribute, no interaction | confirmed |
| Favourited state | Heart icon can be filled red | Toggle state for heart icon | confirmed |

## 3. Existing Component and Change Scope

- Existing component: `src/components/IconButton/IconButton.tsx` with 2 variants (primary/secondary) and 5 states
- Change reason: Add icon variants and Favourited state per Figma design
- Files to change:
  - `src/components/IconButton/IconButton.tsx` - Add icon prop types and favourited state
  - `src/components/IconButton/IconButton.css` - Add favourited styles
  - `src/components/IconButton/IconButton.stories.tsx` - Update stories for all icons and states

## 4. Nested Parts

No nested Figma instances. Icons are inline SVGs.

- Confirmed absence: Icons are inline SVG, not separate component instances

## 5. Figma States and Sizes

| Figma Node/Combination | Reading Basis | Event or State | Applied Area | Different from Default | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| Default + Secondary + L | Figma screenshot | Default state | Background: white, Icon: dark | Base state | Configurable | CSS class | confirmed |
| Hover + Secondary + L | Figma screenshot | Hover | Background: #DDDDDD | Hover effect | Configurable | :hover | confirmed |
| Pressed + Secondary + S | Figma screenshot | Active/Pressed | Background: #DDDDDD | Press effect | Configurable | :active | confirmed |
| Focus + Secondary + L | Figma screenshot | Focus | Ring around button | Focus ring | Configurable | :focus-visible | confirmed |
| Disabled + Secondary + L | Figma screenshot | Disabled | Background: light gray, Icon: gray | Disabled state | Configurable (gray) | :disabled | confirmed |
| Favourited + Secondary + L | Figma screenshot | Favourited | Heart icon filled red | Favourited state | Heart (red filled) | CSS class | confirmed |

- Focus ring: 2px black border around button
- Sizes: L (32x32px, 16x16px icon), S (24x24px, 16x16px icon)

## 6. Colors and Design Tokens

| Element/State | Figma Value | Primitive | Semantic/Role | CSS Value | Match | Reason |
|---|---|---|---|---|---|---|
| Secondary background | White | --color-shade-01 | --color-bg | var(--color-bg) | yes | Background |
| Secondary hover | #DDDDDD | --color-neutral-03 | --color-neutral-03 | var(--color-neutral-03) | yes | Hover state |
| Secondary pressed | #DDDDDD | --color-neutral-03 | --color-neutral-03 | var(--color-neutral-03) | yes | Active state |
| Secondary icon | Dark | --color-shade-02 | --color-text | var(--color-text) | yes | Text color |
| Disabled background | Light gray | --color-neutral-02 | --color-surface | var(--color-surface) | yes | Disabled state |
| Disabled icon | Gray | --color-neutral-05 | --color-text-disabled | var(--color-text-disabled) | yes | Disabled text |
| Favourited heart | Red | --color-primary | --color-primary | var(--color-primary) | yes | Favourited state |
| Focus ring | Black | --color-shade-02 | --color-text | var(--color-text) | yes | Focus ring |

## 7. Icons and Assets

| Asset | Source | Size/Color/Stroke | States | Not in States | Confirmed |
|---|---|---|---|---|---|
| Heart icon (outline) | Inline SVG | 16x16px, currentColor | Default, Hover, Pressed, Focus, Disabled | Favourited | confirmed |
| Heart icon (filled) | Inline SVG | 16x16px, red | Favourited | Others | confirmed |
| Arrow right icon | Inline SVG | 16x16px, currentColor | All states | None | confirmed |
| Chevron left icon | Inline SVG | 16x16px, currentColor | All states | None | confirmed |
| Chevron right icon | Inline SVG | 16x16px, currentColor | All states | None | confirmed |
| User icon | Inline SVG | 20x20px, currentColor | All states | None | confirmed |

## 8. Public API and Functionality

| Prop/Event | Basis | Default/Allowed | Actual Behavior | Keyboard/Disabled | User Confirmed |
|---|---|---|---|---|---|
| variant | Figma Type | "primary" \| "secondary", default "primary" | Sets background/icon color style | - | confirmed |
| state | Storybook only | "default" \| "hover" \| "pressed" \| "focus" \| "disabled" \| "favourited", default "default" | Visual state for Storybook | disabled sets disabled attr | confirmed |
| icon | Figma icon | "heart" \| "arrowRight" \| "chevronLeft" \| "chevronRight" \| "user", default "user" | Icon to display | - | confirmed |
| size | Figma size | "s" \| "l", default "l" | Button size | - | confirmed |
| label | Accessibility | string | aria-label and title | - | confirmed |
| onClick | Standard button | () => void | Click handler | Disabled blocks click | confirmed |

## 9. Q&A and User Decisions

No open questions. All decisions confirmed from Figma design.

## 10. Verification Plan

| Check Target | Expected Result | Method | Evidence |
|---|---|---|---|
| All icons display correctly | Heart, Arrow, Chevron Left, Chevron Right, User icons render | Storybook visual | SVG present |
| Favourited state | Heart icon filled red | Storybook visual | Red heart |
| Default Secondary state | White background, dark icon | Storybook visual | Screenshot |
| Hover states | #DDDDDD background on hover | Storybook interaction | Visual check |
| Pressed states | #DDDDDD background on click | Storybook interaction | Visual check |
| Focus states | Black ring around button | Storybook tab key | Visual check |
| Disabled states | Light gray background, gray icon, no interaction | Storybook visual | Visual check |
| TypeScript compiles | No type errors | pnpm typecheck | Exit code 0 |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions: Approve implementation matching Figma design with multiple icons and Favourited state
- Approved revision: pending
- Remaining conditions: None
