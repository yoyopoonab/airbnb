---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=208-3237
facts_complete: true
open_questions: 0
---

# Accordion Stories Update Plan

## 1. Request and Rules

- Request: Update Accordion Storybook stories to match Figma design (node 208:3237)
- Constraint: DO NOT modify existing component files (.tsx or .css), ONLY update stories
- Figma: Accordion node 208:3237, 2 states (Open/Closed)
- Existing component: Already implemented with size/align/disabled/items props

## 2. Figma Design

From facts file:
- State=Closed: 628×50, chevron pointing down
- State=Open: 628×242, chevron pointing up, content visible
- Title: 22px, #222222, SF Pro Regular
- Content: 18px, #717171, SF Pro Regular
- Divider: #D3D3D3
- Example content: "What is AirCover?" with AirCover description

## 3. Changes

### Files to Change
- `src/components/Accordion/Accordion.stories.tsx` ONLY

### Stories to Add/Update
1. **Closed** — Figma State=Closed (defaultOpen: [])
2. **Open** — Figma State=Open (defaultOpen: ["aircover"])
3. **Interactive** — Click to toggle between states
4. **MultipleItems** — Multiple accordion items
5. **SingleMode** — Only one item open at a time
6. **Sizes** — Show sm/md/lg sizes
7. **Alignment** — Show start/end alignment
8. **Matrix** — Size × Align combinations

### Content
Use Figma example: "What is AirCover?" with AirCover description text

## 4. Verification

- pnpm typecheck
- pnpm ai:check Accordion
- pnpm ai:verify Accordion
- git status (only stories file should be modified)

## 5. Q&A

All questions resolved. No open items.
