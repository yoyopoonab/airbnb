---
kind: typography
revision: 1
status: approved
source_url: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=245-3518
typography_hash: 1ba8b08b97ef5f58bb721b550d40ee0ca58005c9fa3ff4e2858b548da55c32c5
base_hash: 0bbe81e2de29142dbda4ea833da4fd3e452fc54203abd0f1c05b2b1e36273fac
content_hash: 90b1dc22645acc2d985c5a6827df201a354fe92d78aa3373a576181d2f0006fb
open_questions: 0
font_check: confirmed
---

# Typography Plan: SF Pro Font

## Figma File/Node
- Source: Airbnb UI Kit, node 245:3518
- Imported: 2026-12-07

## Font Selection
- **Chosen font**: SF Pro (from Figma text styles)
- **Font files**: Available in my-assets/typo/ (SF Pro variable + italic)
- **Reason**: Matches Figma design system exactly

## Token Mappings

<!-- typography-mappings:start -->
| Existing CSS Token | Figma Style Name | Field | Raw Value | Unit/Ref Check | Reason |
|---|---|---|---|---|---|
| --font-sans | Body Copy/14pt Regular | family | SF Pro | - | System font → SF Pro |
<!-- typography-mappings:end -->

## Line Height Question
All Figma text styles show `lineHeight: 100` without units. This is likely **percent** (100% of font size), which is standard for Figma. Confirming this assumption.

## Questions

| Question | Options/Impact | Student Answer | Status |
|---|---|---|---|
| Line height unit for all text styles (value: 100) | Percent (100% of font size) / Pixels (100px) / Multiplier (1.0x) | Percent | answered |

## Student Confirmation
- Student confirms: SF Pro font files are installed in my-assets/typo/
- Student understands: Browser shows fallback font if SF Pro doesn't load
- Student will check: Storybook → Foundation → Typography for "Loaded" status
