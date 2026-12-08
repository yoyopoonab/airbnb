---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=238-2309
facts_complete: true
open_questions: 0
---

# Link Component Implementation Plan

## 1. Component Overview

**Component Name:** Link  
**Figma Node:** 238:2309  
**Purpose:** Text link component for navigation and actions

## 2. Variants and Properties

### Properties (from Figma):

| Property | Values | Description |
|----------|--------|-------------|
| **State** | Default, Focus | Visual state of the link |
| **Size** | Small, Medium | Text size variant |
| **Type** | Subtle Link, Legal Link | Color/style variant |
| **Icon** | On, Off | Show right arrow icon |

### Variant Combinations (8 total):

1. Default + Small + Subtle Link + Icon Off (33×14)
2. Default + Small + Subtle Link + Icon On (not in Figma)
3. Default + Medium + Subtle Link + Icon Off (83×17)
4. Default + Medium + Subtle Link + Icon On (97×17)
5. Default + Small + Legal Link + Icon Off (100×14)
6. Default + Small + Legal Link + Icon On (not in Figma)
7. Default + Medium + Legal Link + Icon Off (not in Figma)
8. Default + Medium + Legal Link + Icon On (not in Figma)
9. Focus + Small + Subtle Link + Icon Off (37×18)
10. Focus + Medium + Subtle Link + Icon Off (90×21)
11. Focus + Medium + Subtle Link + Icon On (101×21)
12. Focus + Small + Legal Link + Icon Off (104×18)

## 3. States

### Implemented States:

| State | Visual Behavior | Implementation |
|-------|----------------|----------------|
| **Default** | No border, text color only | Base styles |
| **Focus** | 2px solid border around text | `:focus-visible` pseudo-class |
| **Hover** | Underline (Subtle) / maintain underline (Legal) | `:hover` pseudo-class |
| **Disabled** | Grayed out text, no pointer | `disabled` prop + styles |

**Note:** Figma only shows Default and Focus states. Hover and Disabled are standard web states that should be implemented.

## 4. Color Roles (Semantic Tokens Only)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Subtle Link text | #222222 | `--color-text` | Default text color for Subtle Link |
| Legal Link text | #004CC4 | `--color-info` | Text color for Legal Link |
| Focus border (Subtle) | #222222 | `--color-text` | Border color on focus for Subtle Link |
| Focus border (Legal) | #004CC4 | `--color-info` | Border color on focus for Legal Link |
| Icon stroke | #222222 | `currentColor` | Inherits from parent text color |

## 5. Typography

| Size | Font Size | Font Weight | Line Height | Text Decoration |
|------|-----------|-------------|-------------|-----------------|
| Small | 12px | 590 (Semibold) | 100% | Underline (Legal) / None (Subtle) |
| Medium | 14px | 590 (Semibold) | 100% | None |

**Font Family:** SF Pro (via `--font-sans` token)

## 6. Icons

### Keyboard Arrow Right Icon
- **Size:** 16×16px
- **Stroke Width:** 1.33333px
- **Stroke Color:** `currentColor` (inherits from text)
- **Path:** `M6 12L10 8L6 4`
- **Usage:** Shown when `Icon=On` property is set
- **Position:** After text content with 4px gap

## 7. Spacing and Dimensions

### Default State:
- **Small:** 33×14px (text only)
- **Medium (no icon):** 83×17px
- **Medium (with icon):** 97×17px
- **Legal Small:** 100×14px

### Focus State (adds 2px border on each side):
- **Small:** 37×18px (33+4 × 14+4)
- **Medium (no icon):** 90×21px (83+7 × 17+4)
- **Medium (with icon):** 101×21px (97+4 × 17+4)
- **Legal Small:** 104×18px (100+4 × 14+4)

### Internal Spacing:
- **Icon gap:** 4px (via `--spacing` token)
- **Border radius:** 4px (via `--radius-sm` token)
- **Border width:** 2px
- **Padding:** 2px (to accommodate border)

## 8. Component API (Props)

```typescript
interface LinkProps {
  /** Link text content */
  children: ReactNode;
  
  /** Visual style variant */
  variant?: 'subtle' | 'legal';  // Maps to Type property
  
  /** Text size */
  size?: 'sm' | 'md';  // Maps to Size property
  
  /** Show right arrow icon */
  hasIcon?: boolean;  // Maps to Icon property
  
  /** URL destination */
  href?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Open in new tab */
  external?: boolean;
  
  /** Additional CSS classes */
  className?: string;
}
```

## 9. Implementation Structure

### File Structure:
```
src/components/Link/
├── Link.tsx          # Component implementation
├── Link.css          # Styles
├── Link.stories.tsx  # Storybook stories
└── index.ts          # Export
```

### CSS Classes:
- `.ds-link` - Base styles
- `.ds-link--subtle` - Subtle Link variant
- `.ds-link--legal` - Legal Link variant
- `.ds-link--sm` - Small size
- `.ds-link--md` - Medium size
- `.ds-link--has-icon` - Icon present
- `.ds-link--disabled` - Disabled state
- `.ds-link--external` - External link indicator
- `.ds-link__icon` - Icon element
- `.ds-link__external` - External icon element

### State Handling:
- **Default:** Base styles
- **Hover:** `:hover` pseudo-class (underline for subtle)
- **Focus:** `:focus-visible` pseudo-class (border)
- **Disabled:** `disabled` attribute + `.ds-link--disabled` class

## 10. Storybook Stories

### Required Stories:

1. **PlainText** - Default state, no borders
   - Subtle Medium: "Cleaning fee"
   - Subtle Medium with Icon: "Show more >"
   - Subtle Small: "Show" (underlined)
   - Legal Small: "Terms of Service" (blue, underlined)

2. **Bordered** - Focus state, with borders
   - Same 4 variants as PlainText but with `hasBorder={true}`

3. **Matrix** - Side-by-side comparison
   - Left column: Default state (no borders)
   - Right column: Focus state (with borders)
   - Shows all 4 variants in both states

4. **Disabled** - Disabled state
   - All 4 variants in disabled state

5. **External** - External links
   - Subtle and Legal variants with external icon

## 11. Accessibility

- Use semantic `<a>` element
- `aria-disabled` for disabled state
- `target="_blank"` + `rel="noopener noreferrer"` for external links
- Focus visible border for keyboard navigation
- Screen reader text for external link indicator

## 12. Self-Check Checklist

Before marking as complete, verify:

- [ ] **Color roles:** Only semantic tokens used (--color-text, --color-info)
- [ ] **States:** Default, Hover, Focus, Disabled all implemented
- [ ] **Nothing invented:** All values from Figma facts
- [ ] **Disabled state:** Grayed out, no pointer, aria-disabled set
- [ ] **Focus state:** 2px border with correct color per variant
- [ ] **Icon:** Correct SVG path, size, and positioning
- [ ] **Typography:** Correct font sizes and weights per size variant
- [ ] **Stories:** All variants shown in PlainText, Bordered, and Matrix

## 13. Questions and Clarifications

**Q: Should Legal Link have an icon variant?**  
A: Figma only shows Legal Link with Icon=Off. We'll support Icon=On for consistency but it's not in the design.

**Q: What about Pressed/Active state?**  
A: Not shown in Figma. We'll implement standard `:active` state (darker color) as best practice.

**Q: What about Loading state?**  
A: Not applicable for links. Links don't have loading states in this design system.

---

**Status:** Awaiting approval to proceed with implementation
