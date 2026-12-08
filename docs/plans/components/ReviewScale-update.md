---
kind: component
component: ReviewScale
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4509
facts_complete: true
open_questions: 0
---

# ReviewScale Component Update Plan

## 1. Request and Applied Rules

- Requested task: Update ReviewScale component to match Figma design
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1367:4509, queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Review scale showing overall rating and category scores | Summary of review scores | ✅ Confirmed |
| Layout | Horizontal: rating left, categories right | Two-column layout | ✅ Confirmed |
| Category grid | 2x2 grid of category scores | Cleanliness, Accuracy, Check-in, Location | ✅ Confirmed |

## 3. Component Structure

### Layout
- **Left side**: Large rating number (44px bold) + description text (13px gray)
- **Right side**: 2x2 grid of category scores (12px)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `rating` | `string` | `"4.9"` | Overall rating number |
| `description` | `string` | `undefined` | Description text below rating |
| `categories` | `Array<{name: string, score: string}>` | `[]` | Category scores (2x2 grid) |

### Design Tokens

| Token | Purpose |
|---|---|
| `--color-surface` | Background (#F7F7F7) |
| `--color-border` | Border (#DDDDDD) |
| `--color-text` | Rating and scores (#222222) |
| `--color-text-secondary` | Description and category names (#717171) |
| `--radius-lg` | Card corners (12px) |

## 4. Implementation Status

The ReviewScale component exists but needs to be updated to match the new Figma design with the horizontal layout and 2x2 category grid.

## 5. Review Scope

This plan documents the updated ReviewScale component. The review should verify:
1. Layout matches Figma design (horizontal, rating left, categories right)
2. Typography matches (44px rating, 13px description, 12px categories)
3. Colors use design tokens
4. Story demonstrates the component

## 6. Files

| File | Purpose |
|---|---|
| `src/components/ReviewScale/ReviewScale.tsx` | Update component implementation |
| `src/components/ReviewScale/ReviewScale.css` | Update styles |
| `src/components/ReviewScale/ReviewScale.stories.tsx` | Add/update story |
