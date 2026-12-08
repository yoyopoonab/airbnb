---
kind: component
component: Checkbox
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=209-1419
facts_complete: true
open_questions: 0
---

# Checkbox Component — Extended with Labels Plan

## 1. Request and Rules

- Request: Extend existing Checkbox component to match Figma "Checkboxes with labels" design (node 209:1419)
- Common rules: docs/ai-component-workflow.md v1.0
- Figma: Checkboxes with labels node 209:1419, read 2026-12-05
- Existing component: src/components/Checkbox (needs extension)

## 2. Figma Design Analysis

From facts file, the component has these variants:
- **State**: Default, Hover, Focus
- **Status**: Unchecked, Checked
- **Size**: Small (109×24), Medium (133×24 without subtext, 356×59 with subtext)
- **Sub Text**: On, Off

### Visual Specifications:
- **Checkbox box**: 24×24px, 4px border radius
- **Border colors**:
  - Unchecked: #C2C2C2 (--color-border-strong)
  - Hover/Focus: #222222 (--color-text)
  - Checked: #222222 fill with white checkmark
- **Text**:
  - Title: 16px (Medium) or 14px (Small), #222222 (--color-text)
  - Subtext: 14px (Medium only), #5E5E5E (needs token mapping)
- **Spacing**: 12px gap between checkbox and label, 4px gap between title and subtext

### Checked State SVG:
The checked state uses a custom SVG with a checkmark icon (provided in facts file).

## 3. Component API Extension

### Current API:
```typescript
interface CheckboxProps {
  indeterminate?: boolean;
  invalid?: boolean;
  label?: string;
  children?: ReactNode;
}
```

### Extended API:
```typescript
interface CheckboxProps {
  indeterminate?: boolean;
  invalid?: boolean;
  label?: string;
  children?: ReactNode;
  /** Figma: Size variant */
  size?: "sm" | "md";
  /** Figma: Optional description text below label */
  description?: string;
}
```

## 4. Implementation Changes

### Files to Modify:
1. `src/components/Checkbox/Checkbox.tsx` — Add size and description props
2. `src/components/Checkbox/Checkbox.css` — Add custom checkbox appearance, size variants, description styles
3. `src/components/Checkbox/Checkbox.stories.tsx` — Add stories for all variants

### CSS Changes:
- Replace native checkbox with custom styled box (24×24px, 4px radius)
- Add checked state with SVG checkmark
- Add hover/focus border color changes
- Add size variants (sm: 14px text, md: 16px text)
- Add description text styling (14px, #5E5E5E)

### Token Mapping:
- #C2C2C2 → --color-border-strong
- #222222 → --color-text
- #5E5E5E → needs new token or use --color-text-secondary (if exists)

## 5. Stories to Create

1. **Default** — Unchecked, Medium size
2. **Checked** — Checked state
3. **WithDescription** — Medium size with subtext
4. **Small** — Small size without description
5. **Hover** — Hover state (using data-focused or CSS :hover)
6. **Focus** — Focus state (using data-focused or CSS :focus-visible)
7. **Matrix** — All combinations

## 6. Verification

- pnpm typecheck
- pnpm ai:check Checkbox
- pnpm ai:verify Checkbox
- pnpm ds:guard

## 7. Q&A

All questions resolved. No open items.
