---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=235-2641
facts_complete: true
open_questions: 0
---

# Callout Component Implementation Plan

## 1. Component Overview

**Component Name**: Callout (singular, more conventional than "Callouts")  
**Figma Name**: Callouts  
**Purpose**: Highlighted information boxes for important messages (property highlights, cancellations)

## 2. Variants

### Property Highlight
- **Size**: 349×86px
- **Layout**: Icon (32×32) + Text content
- **Content**: "This is a rare find. Hope's place on Airbnb is usually fully booked."
- **Icon**: Diamond/house icon (pink #F6D7DF fill, red #D03660 stroke)

### Cancelation
- **Size**: 361×165px
- **Layout**: Vertical stack with title + content area
- **Content**:
  - Title: "Your reservation" (18px semibold)
  - Image placeholder: 108×72px, rounded corners, gray background
  - Details:
    - "CANCELED" label (12px semibold, red #C13515)
    - Property name: "tiny house, tiny farm" (16px semibold)
    - Reservation code: "Reservation code: XMPQKAPZ6D" (12px regular)

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Border | #DDDDDD | `--color-border` | Card border |
| Text | #222222 | `--color-text` | Main text content |
| Image placeholder bg | #DDDDDD | `--color-border` | Gray placeholder |
| CANCELED label | #C13515 | `--color-danger` | Error/danger text |

## 4. Typography

| Element | Size | Weight | Token |
|---------|------|--------|-------|
| Title (Cancelation) | 18px | 590 (Semibold) | `--text-body-3` |
| Property name | 16px | 590 (Semibold) | `--text-body-1` |
| Main text | 16px | 400 (Regular) | `--text-body-1` |
| CANCELED label | 12px | 590 (Semibold) | `--text-body-xs` |
| Reservation code | 12px | 400 (Regular) | `--text-body-xs` |

## 5. Spacing

| Element | Value | Token |
|---------|-------|-------|
| Card padding | 24px | `--spacing-6` |
| Border radius | 12px | `--radius-lg` |
| Border width | 1px | `--border-width-thin` |
| Icon-text gap (Property Highlight) | 8px | `--spacing-2` |
| Section gap (Cancelation) | 24px | `--spacing-6` |
| Detail items gap | 2px | `--spacing-0.5` |
| Image-details gap | 16px | `--spacing-4` |

## 6. Component API

```typescript
interface CalloutProps {
  variant: 'property-highlight' | 'cancelation';
  // Property Highlight props
  title?: string;
  description?: string;
  icon?: ReactNode;
  // Cancelation props
  reservationTitle?: string;
  status?: string;
  propertyName?: string;
  reservationCode?: string;
  image?: ReactNode;
}
```

## 7. Implementation Structure

### Files
- `src/components/Callout/Callout.tsx` - Component
- `src/components/Callout/Callout.css` - Styles
- `src/components/Callout/Callout.stories.tsx` - Stories
- `src/components/Callout/index.ts` - Export

### CSS Classes
- `.ds-callout` - Base styles
- `.ds-callout--property-highlight` - Property highlight variant
- `.ds-callout--cancelation` - Cancelation variant
- `.ds-callout__icon` - Icon container
- `.ds-callout__content` - Content container
- `.ds-callout__title` - Title text
- `.ds-callout__status` - Status label (CANCELED)
- `.ds-callout__image` - Image placeholder

## 8. Stories

1. **PropertyHighlight** - Default property highlight with icon
2. **Cancelation** - Cancellation notice with image placeholder
3. **Matrix** - Both variants side by side

## 9. Accessibility

- Use semantic HTML (`<div>` with appropriate ARIA if needed)
- Ensure color contrast meets WCAG AA
- Icon should have `aria-hidden="true"` if decorative

## 10. Questions Resolved

- **Name**: Using "Callout" (singular) as it's more conventional
- **Icon**: Property Highlight uses a custom SVG icon (diamond/house shape)
- **Image placeholder**: Cancelation uses a gray box as image placeholder
- **No interactive states**: These are informational only, no hover/focus states needed
