---
kind: component
component: HostInfo
revision: 1
status: approved
source_kind: figma
source_url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4512"
facts_complete: true
open_questions: 0
---

# HostInfo Component Plan

## 1. Request and Applied Rules

- Requested task: Create HostInfo component based on screenshot
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Source: Screenshot provided by user
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Host information display | Shows host details with avatar, name, badge, and description | ✅ Confirmed |
| Layout | Horizontal: avatar left, content right | Two-column flex layout | ✅ Confirmed |
| Content | Name, badge, summary, description | All text content from screenshot | ✅ Confirmed |

## 3. Component Structure

### Layout
- **Left side**: Circular avatar placeholder (gray circle)
- **Right side**: Content stack
  - Host name (bold) + Superhost badge (inline)
  - Summary line (gray, smaller text)
  - Description text (regular)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | `"Claire Vance"` | Host name |
| `isSuperhost` | `boolean` | `true` | Show Superhost badge |
| `summary` | `string` | `undefined` | Summary line (guests, bedrooms, etc.) |
| `description` | `string` | `undefined` | Host description text |
| `avatarUrl` | `string` | `undefined` | Avatar image URL (optional, shows placeholder if not provided) |

### Design Tokens

| Token | Purpose |
|---|---|
| `--color-text` | Name and description (#222222) |
| `--color-text-secondary` | Summary text (#717171) |
| `--color-neutral-02` | Avatar placeholder background |
| `--color-primary` | Superhost badge (#FF385C) |
| `--radius-full` | Avatar circle (9999px) |
| `--radius-sm` | Badge corners (4px) |

## 4. Implementation Status

New component to be created. No existing HostInfo component found.

## 5. Review Scope

This plan documents the new HostInfo component. The review should verify:
1. Layout matches screenshot (avatar left, content right)
2. Typography matches (bold name, gray summary)
3. Superhost badge displays correctly
4. Story demonstrates the component

## 6. Files

| File | Purpose |
|---|---|
| `src/components/HostInfo/HostInfo.tsx` | New component |
| `src/components/HostInfo/HostInfo.css` | Component styles |
| `src/components/HostInfo/HostInfo.stories.tsx` | Storybook story |
| `src/components/HostInfo/index.ts` | Public export |
