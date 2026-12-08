# Spec: Airbnb Stay Browser

## User stories

### Story 1 — Browse stays on the home page (Priority: P1)

As a visitor, I want to see a curated list of stays on the home page so that I can find accommodations I like.

Why P1: The home page is the main entry point showing stays, search, and inspiration sections.

Acceptance scenarios:

1. Given I am on the home page, When the page loads, Then I see the header with navigation, search bar, hero banner, guide cards, stay cards, destination cards, and footer.
2. Given I am on the home page, When I look at the "Recently viewed" section, Then I see 4 stay cards: Kyoto Cedar Villa, Cotswolds Stone Cottage, Nordic Glass Cabin, Victoria Peak Suite.
3. Given I am on the home page, When I look at the "Ways to experience Kyoto & beyond" section, Then I see 4 stay cards: Hinoki Cedar Bath Stay, Moss Garden Walk, Ubud Bamboo Retreat, Big Sur Forest Cabin.

### Story 2 — Search for stays (Priority: P1)

As a visitor, I want to search for stays by location so that I can find accommodations in a specific place.

Why P1: Search is a core feature on the home page.

Acceptance scenarios:

1. Given I am on the home page, When I type a location in the "Where" field and press the search button, Then the stay cards filter to show only matching stays.
2. Given I am on the home page, When I search for a location that has no matching stays, Then I see "No stays found."

### Story 3 — Filter stays by category (Priority: P2)

As a visitor, I want to filter stays by category so that I can narrow down the type of accommodation.

Acceptance scenarios:

1. Given I am on the home page, When I click a category tab (All Stays, Hotel, Villas, Services, Experiences), Then that tab becomes selected.

### Story 4 — View a listing detail (Priority: P1)

As a visitor, I want to view a listing's full details so that I can decide whether to book it.

Why P1: The listing detail page shows photos, amenities, reviews, and pricing.

Acceptance scenarios:

1. Given I am on the listing detail page, When the page loads, Then I see the photos, title "Secluded Cabin with Mountain Views", rating, location, host info, amenities, reviews, and reservation card.
2. Given I am on the listing detail page, When I look at the reviews section, Then I see 4 review cards from Marcus Chen, Elena Rostova, Hannah Lin, and David Park.

### Story 5 — Save a stay (Priority: P2)

As a visitor, I want to save a stay by clicking a heart icon so that I can mark it as a favorite.

Acceptance scenarios:

1. Given I am on the home page or listing detail page, When I click the heart on a stay card or the Save button, Then the heart turns full or empty.
2. Given I have clicked the heart, When I reload the page, Then the heart returns to its default state (not saved).

### Story 6 — Reserve a stay (Priority: P2)

As a visitor, I want to reserve a stay from the listing detail page so that I can book it.

Acceptance scenarios:

1. Given I am on the listing detail page, When I click the "Reserve" button, Then I see "Thanks! This is a demo — no booking was made."

## Edge cases

- Search with no matching results: show "No stays found."
- Heart toggle resets after page reload.

## Functional requirements

- FR-001: The site MUST display a home page with search, category tabs, stay cards, guide cards, destination cards, and a footer.
- FR-002: Users MUST be able to type in the "Where" search field and filter stay cards by location.
- FR-003: Users MUST be able to click category tabs to select a category.
- FR-004: The site MUST display a listing detail page with photos, title, host info, amenities, reviews, and a reservation card.
- FR-005: Users MUST be able to toggle the heart icon on stay cards and the Save button on the listing detail page.
- FR-006: Users MUST be able to click the "Reserve" button and see a demo confirmation message.

## Key entities

- Stay: name, location, rating, price per night
- Review: author, date, stars, text
- Amenity: name, icon
- Destination: name

## Success criteria

- SC-001: The home page shows all 12 sections as described in the documents.
- SC-002: The listing detail page shows all 10 sections as described in the documents.
- SC-003: Search filters stay cards and shows "No stays found." when nothing matches.

## Clarifications

### Session 2026-12-08

- Q: What is the name of this project? → A: Airbnb Stay Browser (chosen in chat)
- Q: Who are the main users? → A: Travelers looking for stays (chosen in chat)
- Q: What voice and tone should the website use? → A: Warm and inviting (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, warm, modern (chosen in chat)
- Q: What is explicitly out of scope? → A: Real bookings and payments (chosen in chat)
- Q: No kit part for footer — what to do? → A: Build from Figma (chosen in chat)
- Q: No kit part for photo gallery — what to do? → A: Build from Figma (chosen in chat)
- Q: About this space paragraphs missing — what to do? → A: Write it later from Figma (chosen in chat)
- Q: What should the main action color communicate? → A: Book / reserve a stay (chosen in chat)
- Q: What should the text colors communicate? → A: Hierarchy of information (chosen in chat)
- Q: What should the first paragraph of 'About this space' say? → A: Perched on three private acres of ponderosa pine, this architectural timber cabin offers uninterrupted panoramic views of the Cascade Range. Floor-to-ceiling low-iron glass brings the shifting alpine light indoors while keeping the living space warm beside a wood-burning stone hearth. (chosen in chat)
