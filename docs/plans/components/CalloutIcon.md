---
kind: component
component: CalloutIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=235-2613
facts_complete: true
open_questions: 0
---

# CalloutIcon Component Implementation Plan

## 1. Component Overview

**Component Name**: CalloutIcon (new component, separate from Icon)  
**Figma Name**: Callout Icons  
**Purpose**: Specialized icons for Callout component variants (Diamond, Tags, Clock)

**Decision**: Create a new component rather than extending Icon because:
- These are specialized callout icons with specific color schemes
- They're used exclusively in the Callout component
- They have fixed 32×32px size (not flexible like general icons)
- They use specific accent colors (not currentColor)

## 2. Variants

### Diamond (32×32px)
- **Use case**: Property Highlight callout
- **Colors**: Pink fill (#F6D7DF), Red stroke (#D03660)
- **Shape**: Diamond/gem shape with triangular facets

### Tags (32×32px)
- **Use case**: Future callout variant (not yet in Callout component)
- **Colors**: White fill, Red stroke (#D03660), Pink accent (#F6D7DF)
- **Shape**: Multiple overlapping tag shapes

### Clock (32×32px)
- **Use case**: Future callout variant (not yet in Callout component)
- **Colors**: Similar accent color scheme
- **Shape**: Clock/time-related icon

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Pink fill | #F6D7DF | `--color-accent-01` | Diamond background, tag accents |
| Red stroke | #D03660 | `--color-accent-02` | Icon outlines/strokes |
| White fill | #FFFFFF | `--color-surface-raised` | Tag backgrounds |

**Note**: These icons use fixed accent colors, not `currentColor`, because they're decorative elements with specific brand colors.

## 4. Sizing

- **Fixed size**: 32×32px (all variants)
- **No size prop**: These are decorative elements with fixed dimensions
- **Container**: 32×32px wrapper with proper positioning

## 5. Component API

```typescript
interface CalloutIconProps {
  type: 'diamond' | 'tags' | 'clock';
  className?: string;
}
```

**Props**:
- `type`: Which icon variant to render (required)
- `className`: Optional additional CSS classes

## 6. Implementation Structure

### Files
- `src/components/CalloutIcon/CalloutIcon.tsx` - Component
- `src/components/CalloutIcon/CalloutIcon.css` - Styles (minimal, mostly positioning)
- `src/components/CalloutIcon/CalloutIcon.stories.tsx` - Stories
- `src/components/CalloutIcon/index.ts` - Export

### SVG Handling
- Inline SVGs (not external files) for better control and theming
- Use exact paths from Figma
- Preserve aspect ratios and viewBox

## 7. Stories

1. **Diamond** - Property highlight icon
2. **Tags** - Tags icon
3. **Clock** - Clock icon
4. **AllVariants** - All three icons side by side

## 8. Integration with Callout

After implementation, update the Callout component to use CalloutIcon instead of inline SVG:

```tsx
// In Callout.tsx
import { CalloutIcon } from '../CalloutIcon';

// In property-highlight variant
{icon && <CalloutIcon type="diamond" />}
```

## 9. Accessibility

- `aria-hidden="true"` on decorative icons
- No interactive behavior (purely decorative)
- Proper SVG structure with viewBox

## 10. Questions Resolved

- **Component name**: CalloutIcon (separate from Icon)
- **Size**: Fixed 32×32px, no size prop
- **Colors**: Use accent tokens, not currentColor
- **SVG approach**: Inline SVGs for better control
