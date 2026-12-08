---
kind: component
component: LinkButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1362-4321
facts_complete: true
open_questions: 0
---

# LinkButton Component Implementation Plan

## 1. Request and Applied Rules

- Requested task: Document and verify the existing LinkButton component
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1362:4321 (Home page), queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Pill-shaped button with optional icon and text | Used for "Read now", "View now", and similar call-to-action links | ✅ Confirmed |
| Clickable area | Full button area | Entire pill is clickable | ✅ Confirmed |
| Click/select/open action | Standard button action | onClick handler execution | ✅ Confirmed |

## 3. Component Structure

### Props

| Prop | Type | Default | Figma variant | Description |
|---|---|---|---|---|
| `icon` | `"grid" \| "share" \| "heart"` | `undefined` | Icon variant | Optional icon to display before text |
| `children` | `ReactNode` | `undefined` | Text content | Button text |
| `label` | `string` | `undefined` | - | Accessible label for screen readers |
| `className` | `string` | `undefined` | - | Additional CSS classes |

### States

| State | Visual | CSS |
|---|---|---|
| Default | White background, dark border | `.ds-linkbutton` |
| Hover | Light gray background | `.ds-linkbutton:hover` |
| Active/Pressed | Darker gray background | `.ds-linkbutton:active` |
| Focus | Focus ring | `.ds-linkbutton:focus-visible` |
| Disabled | Reduced opacity, no pointer | `.ds-linkbutton:disabled` |

## 4. Design Tokens Used

| Token | Purpose |
|---|---|
| `--spacing` | Gap, padding, border-radius |
| `--color-neutral-03` | Border color, hover background |
| `--color-neutral-05` | Active/pressed background |
| `--color-bg` | Default background |
| `--color-text` | Text and icon color |
| `--duration-fast` | Transition duration |
| `--ease-standard` | Transition easing |

## 5. Figma Design Reference

From the Home page Figma layers:
- Hero section "Start a trip with AI" button: `frame id="1326:4125"` (193×46px)
- Editorial card "Read now" links: `frame id="1326:4139"` (92×30px)

The LinkButton appears as a pill-shaped element with:
- Rounded corners (border-radius: 16px)
- 1px border
- Icon (16×16) + text layout
- Horizontal padding

## 6. Implementation Status

The component already exists at `src/components/LinkButton/LinkButton.tsx` with:
- ✅ Three icon variants (grid, share, heart)
- ✅ Pill-shaped styling
- ✅ Hover and active states
- ✅ Proper accessibility (aria-label support)
- ✅ TypeScript types

## 7. Review Scope

This plan documents the existing implementation. The review should verify:
1. The component matches the Figma design
2. All states work correctly (default, hover, active, focus, disabled)
3. Icons render correctly
4. Accessibility requirements are met

## 8. Files

| File | Purpose |
|---|---|
| `src/components/LinkButton/LinkButton.tsx` | Component implementation |
| `src/components/LinkButton/LinkButton.css` | Component styles |
| `src/components/LinkButton/LinkButton.stories.tsx` | Storybook stories |
| `src/components/LinkButton/index.ts` | Public export |
