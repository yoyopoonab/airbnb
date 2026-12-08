---
kind: component
component: Input
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=208-2159
facts_complete: true
open_questions: 0
---

# Input Component Implementation Plan

## 1. Component Overview

**Component Name**: Input (code name, Figma calls it "Inputs")  
**Figma Node**: 208:2159  
**Purpose**: Text input field with optional label, helper text, icon, and error state

## 2. Variants and Properties

### Properties (from Figma):
- **State**: Default, Hover, Focus, Filled
- **Status**: Default, Error
- **Label**: On, Off (optional label text above input)
- **Helper Text**: On, Off (optional helper/error text below input)
- **Icon**: On, Off (optional icon inside input, e.g., calendar)

### Variant Combinations (40 total):
The component has 40 variant combinations based on the properties above. Key combinations include:
- Default state with/without label, helper text, icon
- Hover state with/without label, helper text, icon
- Focus state with/without label, helper text, icon
- Filled state with/without label, helper text, icon
- Error status for all states

## 3. States

### Implemented States:
| State | Visual Behavior | Implementation |
|-------|----------------|----------------|
| **Default** | Border #B0B0B0, placeholder text | Base styles |
| **Hover** | Border #222222 | `:hover` pseudo-class |
| **Focus** | Border #222222, focus ring | `:focus-visible` pseudo-class |
| **Filled** | Border #717171, text #222222 | When input has value |
| **Error** | Border #C13515, background #FEF8F6, text #C13515 | `error` prop |

## 4. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Border (default) | #B0B0B0 | `--color-neutral-06` | Input border in default state |
| Border (hover/focus) | #222222 | `--color-text` | Input border on hover/focus |
| Border (filled) | #717171 | `--color-text-secondary` | Input border when filled |
| Border (error) | #C13515 | `--color-danger` | Input border in error state |
| Placeholder text | #717171 | `--color-text-secondary` | Placeholder text color |
| Input text (filled) | #222222 | `--color-text` | Input text when filled |
| Error background | #FEF8F6 | `--color-error-01` | Background in error state |
| Error text | #C13515 | `--color-danger` | Error message text |
| Label text | #222222 | `--color-text` | Label text color |
| Helper text | #717171 | `--color-text-secondary` | Helper text color |

## 5. Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|-------------|-------------|
| Label | 14px | 590 (Semibold) | 100% |
| Input text | 16px | 400 (Regular) | 100% |
| Placeholder | 16px | 400 (Regular) | 100% |
| Helper text | 12px | 400 (Regular) | 100% |

**Font Family:** SF Pro (via `--font-sans` token)

## 6. Icons

### Calendar Icon (imgCalendarToday)
- **Size:** 16×16px
- **Usage:** Right side of input (optional)
- **Color:** Inherits from input text color

### Error Icon (imgVector)
- **Size:** 16×16px
- **Usage:** Left side of error message
- **Color:** #C13515 (--color-danger)

### Line Separator (imgLine2)
- **Usage:** Separator line in filled state
- **Color:** #717171 (--color-text-secondary)

## 7. Spacing and Dimensions

### Input Field:
- **Width:** 520px (base), 522px (with label)
- **Height:** 51px (without label), 61px (with label)
- **Padding:** 12px horizontal, 16px vertical
- **Border:** 1px solid
- **Border radius:** 8px

### Label:
- **Height:** 18px (when present)
- **Gap from input:** 8px

### Helper Text:
- **Height:** 19px (when present)
- **Gap from input:** 12px

### Icon:
- **Size:** 16×16px
- **Position:** Right side of input, 12px from right edge

## 8. Component API (Props)

```typescript
interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Label text above the input */
  label?: string;
  /** Helper text below the input */
  helperText?: string;
  /** Show icon on the right side */
  icon?: ReactNode;
  /** Error state */
  error?: boolean;
  /** Error message (shown when error=true) */
  errorMessage?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
}
```

## 9. Implementation Structure

### Files
- `src/components/Input/Input.tsx` - Component
- `src/components/Input/Input.css` - Styles
- `src/components/Input/Input.stories.tsx` - Stories
- `src/components/Input/index.ts` - Export

### CSS Classes
- `.ds-input` - Base container
- `.ds-input__label` - Label text
- `.ds-input__field` - Input field container
- `.ds-input__input` - Actual input element
- `.ds-input__icon` - Icon container
- `.ds-input__helper` - Helper text
- `.ds-input__error` - Error message
- `.ds-input--error` - Error state
- `.ds-input--filled` - Filled state
- `.ds-input--hover` - Hover state
- `.ds-input--focus` - Focus state

## 10. Stories

1. **Default** - Default state without label or helper text
2. **WithLabel** - With label text
3. **WithHelperText** - With helper text
4. **WithIcon** - With icon (calendar)
5. **Filled** - Filled state with value
6. **Error** - Error state with error message
7. **AllStates** - Matrix showing all state combinations

## 11. Accessibility

- Use semantic `<input>` element with proper `type`
- Label should be associated with input via `htmlFor` and `id`
- Error state should use `aria-invalid` and `aria-describedby`
- Focus state should be clearly visible
- Icon should have `aria-hidden="true"` if decorative

## 12. Self-Check Checklist

Before marking as complete, verify:

- [ ] Color roles: Only semantic tokens used
- [ ] States: All 5 states implemented (Default, Hover, Focus, Filled, Error)
- [ ] Nothing invented: All values from Figma facts
- [ ] Error state: Red border, light red background, error message
- [ ] Icons: Calendar and error icons match Figma exactly
- [ ] Dimensions: 520px width, correct heights for each variant
- [ ] Border radius: 8px on input field
- [ ] Typography: 14px label, 16px input, 12px helper text

## 13. Questions Resolved

- **Component name**: Input (singular, more conventional)
- **Error background**: Using `--color-error-01` (#FEF8F6)
- **Border default**: Using `--color-neutral-06` (#B0B0B0)
- **Icon support**: Accept ReactNode for flexibility (calendar, etc.)
- **Size variants**: Supporting sm/md/lg for future extensibility
