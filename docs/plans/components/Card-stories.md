---
kind: component
component: Card-stories
revision: 2
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=238-2378
facts_complete: true
open_questions: 0
---

# Card Stories Update Plan

## 1. Request and Rules

- Request: Update Card Storybook stories to match Figma design (node 238:2378)
- Constraint: DO NOT modify component files (.tsx or .css), ONLY update stories
- Figma: Card node 238:2378, 6 card type variants shown
- Existing component: Simple container with no cardType prop

## 2. Figma Design

From facts file:
- 6 card types shown: Default Card, Sleep Card, Reservation Card, Reservation Confirmation Card, Discount Card, Map Card
- Each has different dimensions and content
- Component lacks props to switch between card types

## 3. Changes

### Files to Change
- `src/components/Card/Card.stories.tsx` ONLY

### Stories to Add/Update
1. **Default** — Render Card container with sample content
2. No other stories possible since component lacks cardType prop

### Approach
- Remove all test code (play functions, userEvent, assertions)
- Keep only visual rendering
- No controls/args that don't exist in component API

## 4. Verification

- pnpm typecheck
- git status (only stories file should be modified)

## 5. Q&A

All questions resolved. No open items.
