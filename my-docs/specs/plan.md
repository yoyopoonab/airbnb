# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-
- Mood words: Clean, warm, modern

### Token intent

- Main action: Book / reserve a stay — the main action color is for booking and reservation buttons.
- Text: Hierarchy of information — darker for headings, lighter for body text and secondary info.
- Notes from the documents: Colors and fonts come from the Figma file. Follow the Figma design for colors and fonts.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Header with logo, nav links, sign in | FR-001, FR-004 |
| CategoryTabs | Category filter tabs (All Stays, Hotel, Villas, Services, Experiences) | FR-003 |
| Search | Search bar with Where, Check-in, Check-out, Who fields | FR-002 |
| Button | "Start a trip with AI", "Read now", "View now", "Reserve", "Sign in" | FR-001, FR-006 |
| Card | Stay cards, guide cards, destination cards, article cards | FR-001, FR-004 |
| IconButton | Heart (Save) toggle, Share button | FR-005 |
| Badge | Superhost badge, rating display | FR-004 |
| ReviewCard | Review cards on listing detail page | FR-004 |
| ReviewScale | Rating breakdown (Cleanliness, Accuracy, Check-in, Location) | FR-004 |
| StructuredList | Amenities list with icons | FR-004 |
| Callout | Partnership banner ("Beyond summer: 12 autumn coastal cottages") | FR-001 |
| LinkButton | "Read now" links on guide and editorial cards | FR-001 |
| TextInput | Check-in, Check-out, Guests fields on reservation card | FR-004 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | The main homepage showing search, stays, and inspiration sections | Story 1, 2, 3 / FR-001, FR-002, FR-003 |
| ListingDetail | /listing | Listing Detail | Showing one stay with its photos, details, bedrooms and price | Story 4, 5, 6 / FR-004, FR-005, FR-006 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation | Airbnb logo. Links: "Discover", "Review", "Plan with AI", "Featured Stay". Right: "USD", "Sign in" button. |
| Where to? | CategoryTabs, Search, Button | Title: "Where to?". Tabs: "All Stays", "Hotel", "Villas", "Services", "Experiences". Fields: "Where", "Check-in", "Check-out", "Who". Round search button. |
| Hero | Card, Button | Title: "Plan your kind of trip". Subtitle about custom stays. Button: "Start a trip with AI". |
| Guide cards | Card, LinkButton | "Where the best Paris hosts stay" with "Read now". "Inside Kyoto's quiet cedar machiyas" with "Read now". |
| Explore the world's most stunning stays | Card | Title: "Explore the world's most stunning stays". 4 gradient cards: "World", "Europe", "Asia", "Americas". |
| Recently viewed | Card | Title: "Recently viewed". Kyoto Cedar Villa · Higashiyama, Kyoto · rating 4.94 · $240 night. Cotswolds Stone Cottage · Bibury, UK · rating 4.88 · $195 night. Nordic Glass Cabin · Selfoss, Iceland · rating 4.93 · $290 night. Victoria Peak Suite · Mid-Levels, Hong Kong · rating 4.95 · $340 night. |
| Ways to experience Kyoto & beyond | Card | Title: "Ways to experience Kyoto & beyond". Hinoki Cedar Bath Stay · rating 4.94 (128) · $289 from $240 per night. Moss Garden Walk · rating 4.91 (94) · $200 from $125 per guest. Ubud Bamboo Retreat · rating 4.88 (212) · $499 from $360 per night. Big Sur Forest Cabin · rating 4.89 (76) · $450 from $310 per night. |
| Partnership banner | Callout, Button | "Beyond summer: 12 autumn coastal cottages" with "View now" button. |
| Editorial guide | Card, LinkButton | "7 perfect days in Florence" with "Read now" button. |
| More to explore | Card | Title: "More to explore". 3 article cards: architectural ryokans, family-friendly countryside homes, Nordic glass cabins guide. |
| Dream Your Next Trip | Card | Title: "Dream Your Next Trip". 4 destination cards: "Nusa Dua, Bali", "Kyoto, Japan", "Paris, France", "Positano, Italy". |
| Footer | Build from Figma | 4 columns: "Support", "Hosting", "Explore", "Airbnb" with links. Bottom: "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap". |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, Search, Button | Airbnb logo. Search pill: "Anywhere", "Any week", "Add guests", round search button. Right: "Become a Host", globe icon, menu button with profile picture. |
| Photos | Build from Figma | 1 big picture left, 4 smaller right. "Show all photos" button bottom right. |
| Title | Text, Badge, IconButton | "Secluded Cabin with Mountain Views". "4.9 · 142 reviews". "Cascade Ridge, Oregon, United States". "Share" and "Save" buttons. |
| Host | Text, Badge | "Hosted by Claire Vance" with Superhost badge. "4 guests · 2 bedrooms · 2 beds · 2 baths · 7 years hosting". Description about the host. |
| About this space | Text | Title: "About this space". Paragraph 1: "Perched on three private acres of ponderosa pine, this architectural timber cabin offers uninterrupted panoramic views of the Cascade Range. Floor-to-ceiling low-iron glass brings the shifting alpine light indoors while keeping the living space warm beside a wood-burning stone hearth." Paragraph 2: "Spend mornings brewing pour-over coffee on the wraparound cedar deck, hike directly onto ridge trails from the property, and unwind under the stars in the private cedar soaking tub. High-speed Starlink wifi and a quiet oak desk support remote workdays effortlessly." |
| Amenities | StructuredList, Icon | Title: "What this place offers". Fast wifi (250 Mbps), Free parking on premises, Private outdoor hot tub, Fully equipped walnut kitchen, Dedicated workspace, Air conditioning & heating, Indoor wood-burning fireplace, Panoramic mountain view. |
| Reviews | ReviewScale, ReviewCard | Rating: "4.9". Categories: Cleanliness, Accuracy, Check-in, Location. Marcus Chen · October 2026 · 5 stars. Elena Rostova · September 2026 · 5 stars. Hannah Lin · August 2026 · 5 stars. David Park · July 2026 · 5 stars. |
| Reservation card | Card, Button, TextInput | "$500" crossed out, "$440 night". "4.99 · 337 reviews". CHECK-IN "2/6/2023", CHECKOUT "2/11/2023", GUESTS "1 guest". "Reserve" button. "You won't be charged yet". "Total before taxes $2,400". Rare find notice. |
| More to explore | Card | Title: "More to explore". 3 article cards: architectural ryokans, family-friendly countryside homes, Nordic glass cabins guide. |
| Footer | Build from Figma | 4 columns: "Support", "Hosting", "Explore", "Airbnb" with links. Bottom: "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap". |

### Data and actions

- Header, Logo: goes to /.
- Header, "Discover" link: opens a tooltip/dropdown menu when clicked.
- Header, "Review", "Plan with AI", "Featured Stay" links: nothing, just show them.
- Header, "USD", "Become a Host", globe button, menu button: nothing, just show them.
- Category tabs: the clicked tab becomes selected. Nothing else changes.
- Search "Where" field: people can type a place.
- Search "Check-in", "Check-out", "Who": nothing, just show them.
- Search button: filters stay cards by the typed place. If nothing matches, show "No stays found."
- "Start a trip with AI" button: nothing for now, just show it.
- Stay cards (Recently viewed, Ways to experience Kyoto): goes to /listing.
- Destination cards (World, Europe, Asia, Americas): goes to /listing.
- Dream Your Next Trip cards (Nusa Dua, Kyoto, Paris, Positano): goes to /listing.
- Guide cards, "Read now" button: nothing for now, just show it.
- Promo cards, "View now" button: nothing for now, just show it.
- Hearts on cards: turns full or empty when clicked. Not saved after reload.
- Footer links: nothing, just show them.
- Listing Detail header: search pill, "Become a Host", globe, menu: nothing, just show them.
- "Show all photos" button: nothing, just show it.
- "Share" button: nothing, just show it.
- "Save" button: heart turns full or empty when clicked. Not saved after reload.
- "Reserve" button: shows "Thanks! This is a demo — no booking was made."
- Review cards: nothing, just show them.
- More to explore cards: nothing, just show them.

### Design rules

- Left and right page margin: 80px on a computer, 24px on a phone.
- Space between sections: 64px (Home), 40px between Header and Photos, 48px between Photos and Title (Listing Detail). Sections in the left column split by a thin line with 32px above and below (Listing Detail).
- Space between cards (gap): 24px (Home), 8px between photos, 16px between review cards, 24px between amenity items (Listing Detail).
- Widest content: 1120px.
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone (Home). Photos: 1 big left, 4 small right. Review cards: 2 per row. More to explore: 3 in a row (Listing Detail).
- Listing Detail: Photos block about 400px tall. Reservation card about 340px wide with 12px corners and soft shadow. Corners: 12px on reservation card and review cards, 8px on "Reserve" button and rare find notice. "Reserve" button full width of reservation card. Designed for computer only (1440px).
