---
kind: component
component: MapChip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=234-2560
facts_complete: true
open_questions: 0
---

# MapChip Component Implementation Plan

## 1. Component Overview

**Component Name**: MapChip (new component, separate from Chip)  
**Figma Name**: Map Chips  
**Purpose**: Price/info chips for map overlays (e.g., "$99" on Airbnb map)

**Decision**: Create a new component rather than extending Chip because:
- MapChip has drop shadow instead of border
- Different states (Viewed, Favorited vs Focus)
- Different dimensions (44×29 vs 59×40)
- Designed for map overlays, not general filtering

## 2. Variants and States

### States (6 total from Figma):
1. **Default** - White bg, #222222 text, drop shadow
2. **Hover** - White bg, #222222 text, drop shadow (slightly larger: 48×31)
3. **Pressed** - #222222 bg, #FFFFFF text, drop shadow
4. **Selected** - #222222 bg, #FFFFFF text, drop shadow
5. **Viewed** - #EBEBEB bg, #B0B0B0 border, #222222 text, drop shadow
6. **Favorited** - White bg, #222222 text, heart icon (#F6475F), drop shadow

### Dimensions:
- Base: 44×29px
- Hover: 48×31px (slightly larger)
- Favorited: 68×29px (wider to accommodate heart icon)
- Padding: 8px horizontal, 6px vertical
- Border radius: 43px (fully rounded)

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Default bg | #FFFFFF | `--color-surface` | Default chip background |
| Default text | #222222 | `--color-text` | Default chip text |
| Pressed/Selected bg | #222222 | `--color-text` | Active chip background |
| Pressed/Selected text | #FFFFFF | `--color-bg` | Active chip text |
| Viewed bg | #EBEBEB | `--color-neutral-02` | Viewed chip background |
| Viewed border | #B0B0B0 | `--color-neutral-06` | Viewed chip border |
| Heart icon | #F6475F | `--color-primary-01` | Favorited heart icon |

## 4. Typography

- Font: SF Pro Semibold (via `--font-sans`)
- Size: 14px (`--text-body-2`)
- Weight: 590 (`--font-weight-semibold`)
- Line height: 100%

## 5. Elevation

- Drop shadow: `0px 1px 2.5px rgba(0,0,0,0.19)` (from Figma "Elevation 02")
- CSS: `box-shadow: 0 1px 2.5px rgba(0, 0, 0, 0.19)`

## 6. Component API

```typescript
interface MapChipProps {
  children: ReactNode;
  state?: 'default' | 'hover' | 'pressed' | 'selected' | 'viewed' | 'favorited';
  favorited?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}
```

**Props**:
- `children`: Chip label text (e.g., "$99")
- `state`: Visual state for Storybook visualization
- `favorited`: Whether to show heart icon
- `disabled`: Whether the chip is disabled
- `onClick`: Click handler
- `className`: Additional CSS classes

## 7. Implementation Structure

### Files
- `src/components/MapChip/MapChip.tsx` - Component
- `src/components/MapChip/MapChip.css` - Styles
- `src/components/MapChip/MapChip.stories.tsx` - Stories
- `src/components/MapChip/index.ts` - Export

### CSS Classes
- `.ds-map-chip` - Base styles
- `.ds-map-chip--hover` - Hover state
- `.ds-map-chip--pressed` - Pressed state
- `.ds-map-chip--selected` - Selected state
- `.ds-map-chip--viewed` - Viewed state
- `.ds-map-chip--favorited` - Favorited state (with heart icon)
- `.ds-map-chip--disabled` - Disabled state
- `.ds-map-chip__heart` - Heart icon

## 8. Heart Icon

SVG from Figma (16×16px, #F6475F fill):
```svg
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z" fill="#F6475F"/>
</svg>
```

## 9. Stories

1. **Default** - Interactive chip with state control
2. **AllStates** - Matrix showing all 6 states

## 10. Accessibility

- Use `<button>` element for proper keyboard interaction
- `aria-pressed` for selected state
- `aria-disabled` for disabled state
- Focus visible ring for keyboard navigation

## 11. Self-Check

- [ ] Color roles: Only semantic tokens used
- [ ] States: All 6 states implemented (Default, Hover, Pressed, Selected, Viewed, Favorited)
- [ ] Nothing invented: All values from Figma facts
- [ ] Disabled state: Grayed out, no pointer, aria-disabled set
- [ ] Heart icon: Correct SVG, correct color (#F6475F)
- [ ] Drop shadow: Correct elevation from Figma

## 12. Questions Resolved

- **Component name**: MapChip (separate from Chip)
- **Element**: Using `<button>` for proper interactivity
- **Heart icon**: Inline SVG with #F6475F color
- **Viewed state colors**: Using --color-neutral-02 (#EBEBEB) and --color-neutral-06 (#B0B0B0)
