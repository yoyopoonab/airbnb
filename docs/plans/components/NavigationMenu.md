---
kind: component
component: NavigationMenu
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=237-2184
facts_complete: true
open_questions: 0
---

# NavigationMenu Component Implementation Plan

## 1. Component Overview

**Component Name**: NavigationMenu (code name, Figma calls it "Drop down / Open")  
**Figma Node**: 237:2184  
**Purpose**: User navigation dropdown menu (Sign up, Log in, Host options, Help)

**Note**: This is different from DropdownMenu (form dropdown). This is a navigation menu typically shown in the header.

## 2. Component Structure

### Visual Layout:
- **Container**: 243×254px, white background, 16px border radius, drop shadow
- **Menu Items**: 5 items stacked vertically
  - "Sign up" (semibold, first item)
  - "Log in" (regular)
  - Separator line (after "Log in")
  - "Host your home" (regular)
  - "Host an experience" (regular)
  - "Help" (regular)
- **Padding**: 24px left, items spaced vertically

### Menu Item Structure:
- **Text**: 14px, #222222
- **First item**: Semibold (590 weight)
- **Other items**: Regular (400 weight)
- **Separator**: 1px line, #DDDDDD, full width

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Container background | #FFFFFF | `--color-surface-raised` | Menu background |
| Text | #222222 | `--color-text` | Menu item text |
| Separator | #DDDDDD | `--color-neutral-03` | Divider line |
| Drop shadow | rgba(0,0,0,0.17) | N/A | Elevation 01 |

## 4. Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|-------------|-------------|
| First item (Sign up) | 14px | 590 (Semibold) | 100% |
| Other items | 14px | 400 (Regular) | 100% |

**Font Family:** SF Pro (via `--font-sans` token)

## 5. Spacing and Dimensions

### Container:
- **Width:** 243px
- **Height:** 254px
- **Padding:** 24px left
- **Border radius:** 16px
- **Drop shadow:** 0px 4px 18px rgba(0,0,0,0.17)

### Menu Items:
- **Item 1 (Sign up):** y=24px, semibold
- **Item 2 (Log in):** y=66px, regular
- **Separator:** y=107px, 1px line
- **Item 3 (Host your home):** y=131px, regular
- **Item 4 (Host an experience):** y=172px, regular
- **Item 5 (Help):** y=213px, regular

## 6. Component API (Props)

```typescript
interface NavigationMenuItem {
  label: string;
  href?: string;
  onClick?: () => void;
  bold?: boolean;
}

interface NavigationMenuProps {
  items: NavigationMenuItem[];
  separatorIndex?: number;
  className?: string;
}
```

**Props**:
- `items`: Array of menu items with label, optional href/onClick, and bold flag
- `separatorIndex`: Index after which to show separator (default: 1, after "Log in")
- `className`: Additional CSS classes

## 7. Implementation Structure

### Files
- `src/components/NavigationMenu/NavigationMenu.tsx` - Component
- `src/components/NavigationMenu/NavigationMenu.css` - Styles
- `src/components/NavigationMenu/NavigationMenu.stories.tsx` - Stories
- `src/components/NavigationMenu/index.ts` - Export

### CSS Classes
- `.ds-navigation-menu` - Container
- `.ds-navigation-menu__item` - Menu item
- `.ds-navigation-menu__item--bold` - Bold/semibold item
- `.ds-navigation-menu__separator` - Separator line

## 8. Stories

1. **Default** - Standard navigation menu with 5 items
2. **CustomItems** - Menu with custom items
3. **NoSeparator** - Menu without separator
4. **AllStates** - Matrix showing different configurations

## 9. Accessibility

- Use `<nav>` element for proper semantics
- `role="menu"` on container
- `role="menuitem"` on each item
- Keyboard navigation: Arrow keys to move, Enter to select
- Focus management: Focus should move to menu when opened

## 10. Self-Check

- [ ] Color roles: Only semantic tokens used
- [ ] Typography: 14px semibold for first item, 14px regular for others
- [ ] Dimensions: 243px width, 254px height
- [ ] Border radius: 16px on container
- [ ] Drop shadow: Matches Figma Elevation 01
- [ ] Separator: 1px line after second item
- [ ] Spacing: 24px left padding, proper vertical spacing

## 11. Questions Resolved

- **Component name**: NavigationMenu (clearer than "Drop down / Open")
- **Purpose**: User navigation menu (not form dropdown)
- **Separator**: Hardcoded after second item (after "Log in")
- **Shadow**: Hardcoded rgba value (no shadow token in design system yet)

---

**Status:** Awaiting approval to proceed with implementation
