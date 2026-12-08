---
kind: component
component: Dropdown
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=233-1865
facts_complete: true
open_questions: 0
---

# Dropdown Component Implementation Plan

## 1. Component Overview

**Component Name**: Dropdown (code name, Figma calls it "Drop Down")  
**Figma Node**: 233:1865  
**Purpose**: Select/dropdown input field with optional label, icon, and loading state

## 2. Variants and Properties

### Properties (from Figma):
- **State**: Default, Hover, Focus, Loading
- **Label**: On, Off (optional label text above the input)
- **Icon**: On, Off (optional credit card icon inside the input)

### Variant Combinations (12 total):
1. Default + Label Off + Icon Off (520×51)
2. Default + Label Off + Icon On (520×61)
3. Default + Label On + Icon Off (520×69)
4. Hover + Label Off + Icon Off (520×51)
5. Hover + Label Off + Icon On (520×61)
6. Hover + Label On + Icon Off (520×69)
7. Focus + Label Off + Icon Off (520×51)
8. Focus + Label Off + Icon On (520×61)
9. Focus + Label On + Icon Off (520×69)
10. Loading + Label Off + Icon Off (520×51)
11. Loading + Label On + Icon Off (520×51)
12. Loading + Label On + Icon On (520×51)

## 3. States

### Implemented States:
| State | Visual Behavior | Implementation |
|-------|----------------|----------------|
| **Default** | Border #B0B0B0, text #222222 | Base styles |
| **Hover** | Border #B0B0B0, text #222222 | `:hover` pseudo-class |
| **Focus** | Border #222222, text #222222 | `:focus-visible` pseudo-class |
| **Loading** | Shows ellipses animation, border #B0B0B0 | `loading` prop |

## 4. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Border (default/hover) | #B0B0B0 | `--color-neutral-06` | Input border |
| Border (focus) | #222222 | `--color-text` | Input border on focus |
| Main text | #222222 | `--color-text` | Input text |
| Label text | #717171 | `--color-text-secondary` | Label above input |
| Icon stroke | #222222 | `currentColor` | Chevron icon |
| CC icon stroke | #B0B0B0 | `--color-neutral-06` | Credit card icon |
| Loading ellipses | white, #B0B0B0, #222222 | Multiple | Loading animation |

## 5. Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|-------------|-------------|
| Input text | 16px | 400 (Regular) | 100% |
| Label text | 14px | 400 (Regular) | 100% |

**Font Family:** SF Pro (via `--font-sans` token)

## 6. Icons

### Chevron Down Icon (imgIcon)
- **Size:** 16×16px
- **Stroke Width:** 1.77778px
- **Stroke Color:** #222222
- **Path:** `M2.66667 6L8 11.3333L13.3333 6`
- **Usage:** Always shown on the right side of the input

### Credit Card Icon (imgCcIcon)
- **Size:** 42×31px
- **Stroke Width:** 2px
- **Stroke Color:** #B0B0B0
- **Usage:** Shown inside the input when `icon={true}`

### Loading Ellipses (imgEllipses)
- **Size:** 36×8px
- **Colors:** white, #B0B0B0, #222222 (3 circles)
- **Usage:** Shown when `loading={true}`

## 7. Spacing and Dimensions

### Input Field:
- **Width:** 520px
- **Height:** 51px (without label), 69px (with label), 61px (with icon)
- **Padding:** 12px horizontal, 16px vertical
- **Border:** 1px solid
- **Border radius:** 8px

### Label:
- **Height:** 18px (when present)
- **Gap from input:** 4px

### Icon positioning:
- **Chevron:** Right side, 16×16px
- **CC icon:** Left side inside input, 42×31px
- **Loading ellipses:** Centered inside input, 36×8px

## 8. Component API (Props)

```typescript
interface DropdownProps {
  /** Optional label text above the input */
  label?: string;
  
  /** Placeholder text inside the input */
  placeholder?: string;
  
  /** Current value */
  value?: string;
  
  /** Show credit card icon inside input */
  icon?: boolean;
  
  /** Show loading state with ellipses */
  loading?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Change handler */
  onChange?: (value: string) => void;
  
  /** Additional CSS classes */
  className?: string;
}
```

## 9. Implementation Structure

### File Structure:
```
src/components/Dropdown/
├── Dropdown.tsx          # Component implementation
├── Dropdown.css          # Styles
├── Dropdown.stories.tsx  # Storybook stories
└── index.ts              # Export
```

### CSS Classes:
- `.ds-dropdown` - Base container
- `.ds-dropdown__label` - Label text
- `.ds-dropdown__input` - Input field container
- `.ds-dropdown__field` - Actual input element
- `.ds-dropdown__icon` - Credit card icon
- `.ds-dropdown__chevron` - Chevron down icon
- `.ds-dropdown__loading` - Loading ellipses
- `.ds-dropdown--focus` - Focus state
- `.ds-dropdown--loading` - Loading state
- `.ds-dropdown--disabled` - Disabled state

## 10. Storybook Stories

### Required Stories:
1. **Default** - Default state without label or icon
2. **WithLabel** - Default state with label
3. **WithIcon** - Default state with credit card icon
4. **WithLabelAndIcon** - Default state with both label and icon
5. **Focus** - Focus state (using `data-focused` attribute)
6. **Loading** - Loading state with ellipses
7. **AllStates** - Matrix showing all combinations

## 11. Accessibility

- Use semantic `<input>` element with proper `type="text"`
- Label should be associated with input via `htmlFor` and `id`
- Focus state should be clearly visible (border color change)
- Loading state should indicate progress to screen readers
- Disabled state should be properly announced

## 12. Self-Check Checklist

Before marking as complete, verify:

- [ ] **Color roles:** Only semantic tokens used (--color-neutral-06, --color-text, --color-text-secondary)
- [ ] **States:** Default, Hover, Focus, Loading all implemented
- [ ] **Nothing invented:** All values from Figma facts
- [ ] **Icons:** Chevron, CC icon, and loading ellipses match Figma exactly
- [ ] **Dimensions:** 520px width, correct heights for each variant
- [ ] **Border radius:** 8px on input field
- [ ] **Typography:** 16px input text, 14px label text

## 13. Questions and Clarifications

**Q: Should the dropdown actually open a menu when clicked?**  
A: No, this is just the input field component. The actual dropdown menu would be a separate component. This component is the trigger/input field only.

**Q: What about keyboard navigation?**  
A: This component is just the visual input field. Keyboard navigation for the actual dropdown menu would be handled by a parent component.

**Q: Should the value be controlled or uncontrolled?**  
A: Support both. Use `value` prop for controlled mode, or let the input manage its own state.

---

**Status:** Awaiting approval to proceed with implementation
