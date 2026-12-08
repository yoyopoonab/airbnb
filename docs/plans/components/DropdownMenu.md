---
kind: component
component: DropdownMenu
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=233-1943
facts_complete: true
open_questions: 0
---

# DropdownMenu Component Implementation Plan

## 1. Component Overview

**Component Name**: DropdownMenu (code name, Figma calls it "Menu / Open")  
**Figma Node**: 233:1943  
**Purpose**: Dropdown menu list that appears when a Dropdown is clicked, showing selectable options with icons

## 2. Component Structure

### Visual Layout:
- **Container**: 520×183px, white background, #B0B0B0 border, 8px border radius, drop shadow
- **Menu Items**: 3 items stacked vertically
  - Each item: CC icon (42×31) + text + optional done checkmark (24×24)
  - First item: selected/hovered state with #F7F7F7 background
  - Items separated by 16px vertical spacing
  - Padding: 16px all around

### Menu Item Structure:
- **Left**: Credit card icon (42×31px, #B0B0B0 stroke)
- **Middle**: Placeholder text (16px, #222222)
- **Right**: Done checkmark icon (24×24px, #5E5E5E) - only on selected item

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Container border | #B0B0B0 | `--color-neutral-06` | Menu border |
| Container background | #FFFFFF | `--color-surface-raised` | Menu background |
| Selected item background | #F7F7F7 | `--color-surface` | Hovered/selected item |
| Text | #222222 | `--color-text` | Menu item text |
| CC icon stroke | #B0B0B0 | `--color-neutral-06` | Credit card icon |
| Done icon | #5E5E5E | `--color-neutral-08` | Checkmark icon |
| Drop shadow | rgba(0,0,0,0.17) | N/A | Elevation 01 |

**Note**: Border color #B0B0B0 maps to `--color-neutral-06` (same as Dropdown border)

## 4. Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|-------------|-------------|
| Menu item text | 16px | 400 (Regular) | 100% |

**Font Family:** SF Pro (via `--font-sans` token)

## 5. Icons

### Credit Card Icon (imgCcIcon)
- **Size:** 42×31px
- **Stroke:** #B0B0B0, 2px width
- **Usage:** Left side of each menu item

### Done Checkmark Icon (imgDone)
- **Size:** 24×24px
- **Fill:** #5E5E5E
- **Usage:** Right side of selected menu item only

## 6. Spacing and Dimensions

### Container:
- **Width:** 520px
- **Height:** 183px (dynamic based on number of items)
- **Padding:** 16px all around
- **Border:** 1px solid #B0B0B0
- **Border radius:** 8px
- **Drop shadow:** 0px 4px 9px rgba(0,0,0,0.17)

### Menu Items:
- **Height:** ~61px each (183px / 3 items)
- **Gap between icon and text:** 16px
- **Gap between items:** 0px (no separator, just spacing from padding)
- **Selected item padding:** 16px (creates the #F7F7F7 background area)

## 7. Component API (Props)

```typescript
interface DropdownMenuItem {
  value: string;
  label: string;
  icon?: ReactNode;
  selected?: boolean;
}

interface DropdownMenuProps {
  items: DropdownMenuItem[];
  selectedIndex?: number;
  onItemClick?: (value: string, index: number) => void;
  className?: string;
}
```

**Props**:
- `items`: Array of menu items with value, label, optional icon, and selected state
- `selectedIndex`: Index of currently selected item (for styling)
- `onItemClick`: Callback when item is clicked
- `className`: Additional CSS classes

## 8. Implementation Structure

### Files
- `src/components/DropdownMenu/DropdownMenu.tsx` - Component
- `src/components/DropdownMenu/DropdownMenu.css` - Styles
- `src/components/DropdownMenu/DropdownMenu.stories.tsx` - Stories
- `src/components/DropdownMenu/index.ts` - Export

### CSS Classes
- `.ds-dropdown-menu` - Container
- `.ds-dropdown-menu__item` - Menu item
- `.ds-dropdown-menu__item--selected` - Selected item state
- `.ds-dropdown-menu__icon` - Left icon (CC icon)
- `.ds-dropdown-menu__text` - Item text
- `.ds-dropdown-menu__check` - Right checkmark icon

## 9. Stories

1. **Default** - Menu with 3 items, first selected
2. **WithIcons** - Menu showing CC icons on all items
3. **MultipleSelected** - Menu with different selected states
4. **AllStates** - Matrix showing different configurations

## 10. Accessibility

- Use `<ul>` and `<li>` elements for proper semantics
- `role="menu"` on container
- `role="menuitem"` on each item
- `aria-selected` on selected items
- Keyboard navigation: Arrow keys to move, Enter to select
- Focus management: Focus should move to menu when opened

## 11. Integration with Dropdown

This component is designed to work with the existing Dropdown component:
- Dropdown triggers the menu on click
- DropdownMenu appears below the Dropdown input
- DropdownMenu passes selected value back to Dropdown
- Dropdown closes the menu after selection

## 12. Self-Check

- [ ] Color roles: Only semantic tokens used
- [ ] Icons: CC icon and done icon match Figma exactly
- [ ] Dimensions: 520px width, proper padding and spacing
- [ ] Border radius: 8px on container
- [ ] Drop shadow: Matches Figma Elevation 01
- [ ] Selected state: #F7F7F7 background on selected item
- [ ] Typography: 16px regular text

## 13. Questions Resolved

- **Component name**: DropdownMenu (clearer than "Menu / Open")
- **Border color**: Using `--color-neutral-06` (#B0B0B0) - matches Dropdown
- **Shadow**: Hardcoded rgba value (no shadow token in design system yet)
- **Item height**: Dynamic based on content, ~61px per item

---

**Status:** Awaiting approval to proceed with implementation
