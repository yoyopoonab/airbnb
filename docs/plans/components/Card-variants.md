---
kind: component
component: Card
revision: 5
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4493
facts_complete: true
open_questions: 0
---

# Card Component - New Variants Plan

## 1. Request and Applied Rules

- Requested task: Add 4 new variants to the Card component (article, guide, hero, promo)
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1367:4493, queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Card component with multiple variants | Reusable card for different content types | ✅ Confirmed |
| New variants | article, guide, hero, promo | Based on Figma design nodes | ✅ Confirmed |
| Click/select/open action | Button clicks within cards | onClick handlers for buttons | ✅ Confirmed |

## 3. Component Structure

### New Variants

| Variant | Size | Layout | Key Features |
|---|---|---|---|
| article | 410×320 | Vertical: image top, text bottom | Heart icon, title, 3 in a row |
| guide | 628×162 | Horizontal: image left, content right | Label, title, "Read now" button |
| hero | 1280×460 | Full-width banner | Gradient, badge, title, CTA button |
| promo | 1280×226 | Split: image left, content right | Label, title, description, "View now" button |

### New Props

| Prop | Type | Default | Variants | Description |
|---|---|---|---|---|
| `label` | `string` | `undefined` | guide, promo | Small label text (e.g., "CITY GUIDE · PARIS") |
| `description` | `string` | `undefined` | hero, promo | Subtitle or description text |
| `buttonText` | `string` | `undefined` | guide, hero, promo | Button text (e.g., "Read now", "View now") |
| `onButtonClick` | `() => void` | `undefined` | guide, hero, promo | Button click handler |
| `badgeText` | `string` | `undefined` | hero | Badge text (e.g., "Powered by Airbnb") |

## 4. Design Tokens Used

| Token | Purpose | Variants |
|---|---|---|
| `--color-surface` | Section background (#F7F7F7) | article |
| `--color-border` | Borders (#DDDDDD) | article |
| `--color-text` | Primary text (#222222) | all |
| `--color-bg` | White background (#FFFFFF) | guide, hero badge |
| `--color-primary` | CTA button (#FF385C) | hero |
| `--color-text-secondary` | Secondary text (#717171) | guide, promo |
| `--radius-lg` | Card corners (12px) | article, guide |
| `--radius-full` | Pill buttons/badges | hero, guide button |

## 5. Figma Design Reference

- Article Card: node 1367:4490 (1440×444 section, 410×320 individual cards)
- Guide Card: node 1367:4491 (628×162)
- Hero/Banner: node 1367:4492 (1280×460)
- Promo Card: node 1367:4489 (1280×226)

## 6. Implementation Status

The Card component already exists with 4 variants (listing, stay, content, text). This plan adds 4 more variants.

## 7. Review Scope

This plan documents the new variants. The review should verify:
1. All 4 new variants match the Figma design
2. Props are correctly typed and documented
3. Styles use design tokens
4. Stories demonstrate all variants

## 8. Files

| File | Purpose |
|---|---|
| `src/components/Card/Card.tsx` | Add new variant implementations |
| `src/components/Card/Card.css` | Add styles for new variants |
| `src/components/Card/Card.stories.tsx` | Add stories for new variants |
