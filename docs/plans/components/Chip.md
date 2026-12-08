---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=234-2568
facts_complete: true
open_questions: 0
---

# Chip Component Implementation Plan

## 1. Component Overview

**Component Name**: Chip (singular, more conventional than "Chips")  
**Figma Name**: Chips  
**Purpose**: Interactive filter/tag chips for selecting options

## 2. Variants and States

### States (from Figma):
1. **Default** - White background, #DDDDDD border, #222222 text
2. **Hover** - White background, #222222 border, #222222 text
3. **Pressed** - White background, #222222 border, #222222 text (slightly smaller: 53×36)
4. **Select** - #222222 background, #222222 border, #FFFFFF text
5. **Focus** - White background, #222222 border (larger: 65×46 for focus ring)

### Dimensions:
- Base size: 59×40px
- Padding: 20px horizontal, 10px vertical
- Border radius: 50px (fully rounded)
- Border: 1px solid

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Default border | #DDDDDD | `--color-border` | Chip border in default state |
| Text (default/hover/pressed) | #222222 | `--color-text` | Chip text color |
| Hover/Pressed/Focus border | #222222 | `--color-text` | Darker border on interaction |
| Select background | #222222 | `--color-text` | Selected chip background |
| Select border | #222222 | `--color-text` | Selected chip border |
| Select text | #FFFFFF | `--color-bg` | Selected chip text |

## 4. Typography

- Font: SF Pro Regular (via `--font-sans`)
- Size: 14px (`--text-body-2`)
- Weight: 400 (`--font-weight-regular`)
- Line height: 100%

## 5. Component API

```typescript
interface ChipProps {
  children: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}
```

**Props**:
- `children`: Chip label text
- `selected`: Whether the chip is in selected state
- `disabled`: Whether the chip is disabled
- `onClick`: Click handler
- `className`: Additional CSS classes

## 6. Implementation Structure

### Files
- `src/components/Chip/Chip.tsx` - Component
- `src/components/Chip/Chip.css` - Styles
- `src/components/Chip/Chip.stories.tsx` - Stories
- `src/components/Chip/index.ts` - Export

### CSS Classes
- `.ds-chip` - Base styles
- `.ds-chip--selected` - Selected state
- `.ds-chip--disabled` - Disabled state
- `.ds-chip:hover` - Hover state
- `.ds-chip:active` - Pressed state
- `.ds-chip:focus-visible` - Focus state

## 7. Stories

1. **Default** - Single chip in default state
2. **Selected** - Chip in selected state
3. **AllStates** - Matrix showing all 5 states (Default, Hover, Pressed, Select, Focus)
4. **Disabled** - Disabled chip

## 8. Accessibility

- Use `<button>` element for proper keyboard interaction
- `aria-pressed` for selected state
- `aria-disabled` for disabled state
- Focus visible ring for keyboard navigation

## 9. Self-Check

- [ ] Color roles: Only semantic tokens used
- [ ] States: All 5 states implemented (Default, Hover, Pressed, Select, Focus)
- [ ] Nothing invented: All values from Figma facts
- [ ] Disabled state: Grayed out, no pointer, aria-disabled set

## 10. Questions Resolved

- **Name**: Using "Chip" (singular) as it's more conventional
- **Element**: Using `<button>` for proper interactivity
- **No icon support**: Figma doesn't show icon variants, so we'll implement text-only chips
