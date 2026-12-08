---
kind: component
component: CheckboxesWithLabels
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=209-1419
facts_complete: true
open_questions: 0
---

# CheckboxesWithLabels Component Plan

## 1. Request and Rules

- Request: Create a new component called "CheckboxesWithLabels" that wraps the existing Checkbox component
- Move the Default and CheckboxesWithLabels stories from Checkbox to this new component
- Rename "CheckboxesWithLabels" story to "With Labels"
- Remove these stories from the Checkbox component
- Common rules: docs/ai-component-workflow.md v1.0
- Figma: Checkboxes with labels node 209:1419

## 2. Component Structure

### New Component: CheckboxesWithLabels
- Location: `src/components/CheckboxesWithLabels/`
- Files:
  - `CheckboxesWithLabels.tsx` - Wrapper component that re-exports Checkbox
  - `CheckboxesWithLabels.stories.tsx` - Stories for the component
  - `index.ts` - Exports

### Component API
```typescript
interface CheckboxesWithLabelsProps {
  children?: ReactNode;
}
```

This is a simple wrapper component that re-exports the Checkbox component for convenience.

## 3. Stories to Move

### From Checkbox.stories.tsx to CheckboxesWithLabels.stories.tsx:

1. **Default** (rename to keep as "Default")
   - Single interactive checkbox (no caption)
   - Controls: label, checked, state, description
   - Args: label="Shared room", checked=false, state="default", description=""

2. **CheckboxesWithLabels** → rename to **With Labels**
   - Single interactive checkbox (with caption)
   - Controls: label, checked, state, description
   - Args: label="Shared room", checked=false, state="default", description="A sleeping space and common areas that may be shared with others"

## 4. Changes to Checkbox Component

- Remove Default and CheckboxesWithLabels stories from Checkbox.stories.tsx
- Keep Checkbox.tsx and Checkbox.css unchanged
- Checkbox.stories.tsx will be empty or removed

## 5. Implementation Steps

1. Create `src/components/CheckboxesWithLabels/CheckboxesWithLabels.tsx`
2. Create `src/components/CheckboxesWithLabels/CheckboxesWithLabels.stories.tsx` with Default and With Labels stories
3. Create `src/components/CheckboxesWithLabels/index.ts`
4. Remove Default and CheckboxesWithLabels stories from `src/components/Checkbox/Checkbox.stories.tsx`

## 6. Verification

- pnpm typecheck
- pnpm ds:guard
- Verify stories render correctly in Storybook

## 7. Q&A

All questions resolved. No open items.
