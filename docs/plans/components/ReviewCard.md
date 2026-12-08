---
kind: component
component: ReviewCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1336-7309
facts_complete: true
open_questions: 0
---

# ReviewCard Component Implementation Plan

## 1. Component Overview

**Component Name**: ReviewCard (code name, Figma calls it "Reviews")  
**Figma Node**: 1336:7309  
**Purpose**: Display a user review with avatar, name, date, star rating, and review text

## 2. Component Structure

### Visual Layout (409×154px):
- **Container**: White background, #DDDDDD border, 12px border-radius, 21px padding
- **Header section** (flex row, space-between):
  - **Left**: Avatar (40×40px circle) + Name/Date (stacked)
  - **Right**: 5 star icons (14×14px each, #FF5A5F color)
- **Review text**: 14px regular, #222222, 20px line-height

### Component API:
```typescript
interface ReviewCardProps {
  avatarUrl?: string;
  name: string;
  date: string;
  rating: number; // 1-5
  reviewText: string;
  className?: string;
}
```

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Container border | #DDDDDD | `--color-border` | Card border |
| Avatar border | #DDDDDD | `--color-border` | Avatar circle border |
| Name text | #222222 | `--color-text` | Reviewer name |
| Review text | #222222 | `--color-text` | Review content |
| Date text | #717171 | `--color-text-secondary` | Review date |
| Star icon | #FF5A5F | `--color-primary` | Star rating (closest match) |

**Note**: Star color #FF5A5F is close to --color-primary (#FF385C). Using --color-primary as the closest semantic token.

## 4. Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|-------------|-------------|
| Name | 16px | 600 (Semibold) | 22px |
| Date | 12px | 400 (Regular) | 16px |
| Review text | 14px | 400 (Regular) | 20px |

**Font Family:** Inter (via `--font-sans` token)

## 5. Spacing and Dimensions

### Container:
- **Width**: 409px (fixed)
- **Padding**: 21px all around
- **Border**: 1px solid #DDDDDD
- **Border radius**: 12px
- **Gap between sections**: 12px

### Header:
- **Avatar size**: 40×40px
- **Avatar border**: 1px solid #DDDDDD
- **Avatar border-radius**: 9999px (circle)
- **Gap between avatar and name**: 12px
- **Gap between stars**: 2px
- **Star size**: 14×14px

## 6. Implementation Structure

### Files
- `src/components/ReviewCard/ReviewCard.tsx` - Component
- `src/components/ReviewCard/ReviewCard.css` - Styles
- `src/components/ReviewCard/ReviewCard.stories.tsx` - Stories
- `src/components/ReviewCard/index.ts` - Export

### CSS Classes
- `.ds-review-card` - Container
- `.ds-review-card__header` - Header section
- `.ds-review-card__avatar` - Avatar circle
- `.ds-review-card__info` - Name/Date container
- `.ds-review-card__name` - Reviewer name
- `.ds-review-card__date` - Review date
- `.ds-review-card__rating` - Star rating container
- `.ds-review-card__star` - Individual star icon
- `.ds-review-card__text` - Review text

## 7. Star Icon

Using inline SVG for the star icon (from Figma):
```svg
<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
  <path d="M3.39792 12.25L4.34583 8.15208L1.16667 5.39583L5.36667 5.03125L7 1.16667L8.63333 5.03125L12.8333 5.39583L9.65417 8.15208L10.6021 12.25L7 10.0771L3.39792 12.25V12.25" fill="currentColor"/>
</svg>
```

## 8. Stories

1. **Default** - Standard review card with all fields
2. **ShortReview** - Review with short text
3. **LongReview** - Review with longer text
4. **CustomRating** - Different rating values (1-5 stars)

## 9. Accessibility

- Use semantic HTML (`<article>` for the card)
- `aria-label` for star rating (e.g., "5 out of 5 stars")
- Proper heading hierarchy for reviewer name
- Alt text for avatar image

## 10. Self-Check

- [ ] Color roles: Only semantic tokens used
- [ ] Typography: Correct font sizes and weights
- [ ] Spacing: Correct padding and gaps
- [ ] Star icon: Correct SVG path and color
- [ ] Avatar: Circular with border
- [ ] Responsive: Fixed width as per Figma (409px)

## 11. Questions Resolved

- **Component name**: ReviewCard (clearer than "Reviews")
- **Star color**: Using --color-primary (#FF385C) as closest match to #FF5A5F
- **Avatar**: Using placeholder circle (no image URL in Figma)
- **Font**: Using --font-sans (Inter) as specified in Figma

---

**Status:** Awaiting approval to proceed with implementation
