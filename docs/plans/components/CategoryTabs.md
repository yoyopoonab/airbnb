---
kind: component
component: CategoryTabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1333-5350
facts_complete: true
open_questions: 0
---

# CategoryTabs Component Implementation Plan

## 1. Component Overview

**Component Name**: CategoryTabs (code name, Figma calls it "Category Tabs")  
**Figma Node**: 1333:5350  
**Purpose**: Horizontal tab navigation for filtering categories (All Stays, Villas, Cabins, Beachfront, Experiences)

## 2. Component Structure

### Visual Layout (549.72×27px):
- **Container**: Flex row, 32px gap, bottom border #DDDDDD, 9px padding-bottom
- **5 Tabs**: Each with icon (16×16px) + text (14px semibold)
  - All Stays (home icon)
  - Villas (villa icon)
  - Cabins (cabin icon)
  - Beachfront (beach icon)
  - Experiences (experiences icon)

### Tab States:
- **Default**: Border #717171, text/icon #717171
- **Hover**: Border #222222, text/icon #222222
- **Pressed**: Border #222222, text/icon #222222
- **Selected**: Same as pressed (active tab)

## 3. Color Roles (Semantic Tokens)

| Element | Figma Color | Semantic Token | Usage |
|---------|-------------|----------------|-------|
| Container border | #DDDDDD | `--color-border` | Bottom border |
| Tab border (default) | #717171 | `--color-text-secondary` | Inactive tab border |
| Tab text/icon (default) | #717171 | `--color-text-secondary` | Inactive tab |
| Tab border (hover/pressed/selected) | #222222 | `--color-text` | Active tab border |
| Tab text/icon (hover/pressed/selected) | #222222 | `--color-text` | Active tab |

## 4. Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|-------------|-------------|
| Tab text | 14px | 600 (Semibold) | 18px |

**Font Family:** Inter (via `--font-sans` token)

## 5. Spacing and Dimensions

### Container:
- **Width**: 549.72px
- **Height**: 27px
- **Gap between tabs**: 32px
- **Padding-bottom**: 9px
- **Border-bottom**: 1px solid #DDDDDD

### Each Tab:
- **Icon size**: 16×16px
- **Icon-text gap**: 8px
- **Text**: 14px semibold

## 6. Component API (Props)

```typescript
interface CategoryTab {
  id: string;
  label: string;
  icon: ReactNode;
}

interface CategoryTabsProps {
  tabs: CategoryTab[];
  selectedTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}
```

**Props**:
- `tabs`: Array of tab items (id, label, icon)
- `selectedTab`: Currently selected tab ID
- `onTabChange`: Callback when tab is clicked
- `className`: Additional CSS classes

## 7. Implementation Structure

### Files
- `src/components/CategoryTabs/CategoryTabs.tsx` - Component
- `src/components/CategoryTabs/CategoryTabs.css` - Styles
- `src/components/CategoryTabs/CategoryTabs.stories.tsx` - Stories
- `src/components/CategoryTabs/index.ts` - Export

### CSS Classes
- `.ds-category-tabs` - Container
- `.ds-category-tabs__tab` - Tab button
- `.ds-category-tabs__tab--selected` - Selected tab state
- `.ds-category-tabs__icon` - Icon container
- `.ds-category-tabs__label` - Tab label text

## 8. Icons

The Figma design includes 5 different icons. I'll create inline SVG components for each:
- Home icon (All Stays)
- Villa icon (Villas)
- Cabin icon (Cabins)
- Beach icon (Beachfront)
- Experiences icon (Experiences)

## 9. Stories

1. **Default** - All tabs with first tab selected
2. **SelectedTab** - Different tab selected
3. **CustomTabs** - Custom tab configuration
4. **AllStates** - Matrix showing default/hover/pressed states

## 10. Accessibility

- Use `<button>` elements for tabs
- `aria-selected` attribute on selected tab
- `role="tablist"` on container
- `role="tab"` on each tab
- Keyboard navigation: Arrow keys to move between tabs

## 11. Self-Check

- [ ] Color roles: Only semantic tokens used
- [ ] Typography: 14px semibold for tab text
- [ ] Spacing: 32px gap between tabs, 8px icon-text gap
- [ ] States: Default, Hover, Pressed, Selected
- [ ] Icons: 5 category icons from Figma
- [ ] Container: Bottom border #DDDDDD

## 12. Questions Resolved

- **Component name**: CategoryTabs (clear and descriptive)
- **Icon approach**: Inline SVG components for each category
- **Selected state**: Same styling as pressed state (#222222)
- **Default tabs**: Use the 5 categories from Figma

---

**Status:** Awaiting approval to proceed with implementation
