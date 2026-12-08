---
kind: component
component: Amenities
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4515
facts_complete: true
open_questions: 0
---

# Amenities Component Plan

## 1. Request and Applied Rules

- Requested task: Create Amenities component based on Figma design
- Read common rules: `docs/ai-component-workflow.md`
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: 1367:4515, queried via MCP
- Target code/tokens: Current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Amenities list for property listing | Shows property amenities in 2-column grid | ✅ Confirmed |
| Layout | 2-column grid, 4 rows | 8 amenities total | ✅ Confirmed |
| Icons | Material Symbols from Figma | Need to map to available icons or use placeholders | ⚠️ Needs clarification |

## 3. Component Structure

### Layout
- **Title**: "What this place offers" (26px semibold)
- **Grid**: 2 columns × 4 rows
- **Each item**: Icon (20px) + Label (16px)
- **Gaps**: 24px horizontal, 16px vertical
- **Border**: Bottom border only (#DDDDDD)
- **Padding**: 33px bottom

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `"What this place offers"` | Section title |
| `items` | `Array<{icon: string, label: string}>` | `[]` | Amenity items with icon name and label |

### Default Items (from Figma)

| Icon (Material Symbol) | Label |
|---|---|
| wifi | Fast wifi (250 Mbps) |
| local_parking | Free parking on premises |
| hot_tub | Private outdoor hot tub |
| kitchen | Fully equipped walnut kitchen |
| desk | Dedicated workspace |
| ac_unit | Air conditioning & heating |
| fireplace | Indoor wood-burning fireplace |
| mountain_view | Panoramic mountain view |

## 4. Design Tokens Used

| Token | Purpose |
|---|---|
| `--color-border` | Bottom border (#DDDDDD) |
| `--color-text` | Text and icons (#222222) |
| `--text-type-header-22pt-semibold` | Title (26px) |
| `--text-body-1` | Item labels (16px) |

## 5. Icon Strategy

**Question**: The Figma design uses Material Symbols Outlined font icons. The my-assets/icons folder doesn't contain specific amenity icons (wifi, parking, hot tub, etc.).

**Options**:
1. Import Material Symbols font and use text-based icons
2. Create simple inline SVG icons for each amenity
3. Use generic placeholder icons from my-assets

**Recommendation**: Option 2 - Create simple inline SVG icons that match the line icon style from Figma.

## 6. Implementation Status

New component to be created. No existing Amenities component found.

## 7. Review Scope

This plan documents the new Amenities component. The review should verify:
1. Layout matches Figma design (2-column grid)
2. Typography matches (26px title, 16px labels)
3. Icons are displayed correctly
4. Story demonstrates the component

## 8. Files

| File | Purpose |
|---|---|
| `src/components/Amenities/Amenities.tsx` | New component |
| `src/components/Amenities/Amenities.css` | Component styles |
| `src/components/Amenities/Amenities.stories.tsx` | Storybook story |
| `src/components/Amenities/index.ts` | Public export |

## 9. Open Questions

- Q1: Which icon approach should be used? → **A: Import Material Symbols font** (chosen in chat)
