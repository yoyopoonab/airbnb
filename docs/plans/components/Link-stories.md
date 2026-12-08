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

# Link Stories Update Plan

## 1. Request and Rules

- Request: Update Link Storybook stories to match Figma design (node 238:2309)
- Constraint: DO NOT modify component files (.tsx or .css), ONLY update stories
- Figma: Link node 238:2309, 8 variants (2 sizes × 2 types × 2 states)
- User wants 4 visual stories matching Figma exactly

## 2. Figma Design

From facts file, 4 visual styles to showcase:
1. Plain text — "Cleaning fee" (Medium, Subtle Link, Icon=Off)
2. With right arrow — "Show more >" (Medium, Subtle Link, Icon=On)
3. Underlined — "Show" (Small, Subtle Link, Icon=Off)
4. Blue underlined — "Terms of Service" (Small, Legal Link, Icon=Off)

## 3. Changes

### Files to Change
- `src/components/Link/Link.stories.tsx` ONLY

### Stories to Create
1. **PlainText** — variant="default", size="md", text="Cleaning fee"
2. **WithArrow** — variant="default", size="md", text="Show more" + arrow icon
3. **Underlined** — variant="inline", size="sm", text="Show"
4. **LegalLink** — variant="inline", size="sm", text="Terms of Service", color=#004CC4, underlined

### Approach
- Remove all test code (play functions, assertions)
- Use render functions to compose exact Figma visuals
- For WithArrow: add SVG arrow icon inline
- For LegalLink: use inline styles for blue color and underline

## 4. Verification

- pnpm typecheck
- git status (only stories file should be modified)

## 5. Q&A

All questions resolved. No open items.
