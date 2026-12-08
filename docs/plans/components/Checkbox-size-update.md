---
kind: component
component: Checkbox
revision: 4
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=209-1420
facts_complete: true
open_questions: 0
---

# Checkbox Component — Size Update Plan

## 1. Request and Rules

- Request: Update existing Checkbox component to match Figma specs exactly (node 209:1420)
- Common rules: docs/ai-component-workflow.md v1.0
- Figma: Checkboxes node 209:1420, read 2026-12-06
- Existing component: src/components/Checkbox (needs size update)

## 2. Figma Design Analysis

From facts file, the checkbox box specifications:
- **Size**: 24×24px (not 20×20 as currently implemented)
- **Border**: 1px solid #C2C2C2 (--color-border-strong)
- **Border radius**: 4px (--radius-sm)
- **Checked state**: Filled #222222 (--color-text) with white checkmark
- **Hover state**: Border changes to #222222 (--color-text)
- **Focus state**: Border #222222 + 2px focus ring with 2px offset

### Variants:
- Property 1 (State): Default, Hover, Focus
- Property 2 (Status): Unchecked, Checked

### Sizes in Figma:
- Default/Hover: 24×24px
- Focus: 32×32px (24×24 box + 4px focus ring on each side)

## 3. Current Implementation Issues

Current Checkbox.css has:
- `.ds-checkbox__box`: 20×20px for md, 16×16px for sm
- Should be: 24×24px for md (matching Figma)

## 4. Implementation Changes

### Files to Modify:
1. `src/components/Checkbox/Checkbox.css` — Update box size to 24×24px

### CSS Changes:
```css
/* Change from: */
.ds-checkbox__box {
  width: calc(var(--spacing) * 5);  /* 20px */
  height: calc(var(--spacing) * 5); /* 20px */
}

/* To: */
.ds-checkbox__box {
  width: calc(var(--spacing) * 6);  /* 24px */
  height: calc(var(--spacing) * 6); /* 24px */
}
```

Note: We only have one size in Figma (24×24), so we'll remove the sm/md size distinction for the box itself. The label text size can still vary.

## 5. Stories

No story changes needed - the existing stories already showcase all states correctly.

## 6. Verification

- pnpm typecheck
- pnpm ds:guard
- Visual verification in Storybook

## 7. Q&A

All questions resolved. No open items.
