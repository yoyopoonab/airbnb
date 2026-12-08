# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Listing Detail page only.
Every answer in parts 1, 2, 3 and 5 was read from the Figma frame "Detail" (1440 x 3601).
Part 4 is not in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check.
The Figma frame holds a real host name, an Instagram name and a licence number. They are left out here, because this site can become public.
-->


## 1. What pages are you building?

- Listing Detail  
  - Address: /listing  
  - Tab title: Listing Detail  
  - For: showing one stay with its photos, details, bedrooms and price

## 2. Do you have a Figma link for each page?

- Listing Detail: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1326-4504&t=yfBFtphnILnWf3gW-4

## 3. What sections does each page have?

**Listing Detail**

1. Header: Airbnb logo on the left. In the middle a search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: "Become a Host", a globe icon, a menu button with a profile picture.

2. Photos: 1 big picture on the left and 4 smaller pictures on the right. Button "Show all photos" on the bottom right.

3. Title: "Secluded Cabin with Mountain Views". Below: rating "4.9 · 142 reviews", location "Cascade Ridge, Oregon, United States". On the right: "Share" and "Save" buttons.

4. Host: "Hosted by Claire Vance" with Superhost badge. Text: "4 guests · 2 bedrooms · 2 beds · 2 baths · 7 years hosting". Description about the host.

5. About this space: Title and two paragraphs describing the cabin.

6. What this place offers: List of amenities with icons — Fast wifi, Free parking, Private outdoor hot tub, Fully equipped kitchen, Dedicated workspace, Air conditioning & heating, Indoor wood-burning fireplace, Panoramic mountain view.

7. Reviews: Rating box "4.9" with category scores (Cleanliness, Accuracy, Check-in, Location). 4 review cards (Marcus Chen, Elena Rostova, Hannah Lin, David Park).

8. Reservation card (on the right): Old price "\$500"crossedout,newprice"\$440 night", rating "4.99 · 337 reviews". Boxes: CHECK-IN "2/6/2023", CHECKOUT "2/11/2023", GUESTS "1 guest". Button "Reserve". Text "You won't be charged yet". Price lines and "Total before taxes \$2,400". Below: rare find notice.

9. More to explore: Title with 3 article cards (architectural ryokans, family-friendly countryside homes, Nordic glass cabins guide).

10. Footer: 4 columns — "Support", "Hosting", "Explore", "Airbnb" with links. Bottom line: "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap".

Things the pages show (stays, menu items, products…)

Amenities:

* Fast wifi (250 Mbps)

* Free parking on premises

* Private outdoor hot tub

* Fully equipped walnut kitchen

* Dedicated workspace

* Air conditioning & heating

* Indoor wood-burning fireplace

* Panoramic mountain view

Reviews:

* Marcus Chen · October 2026 · 5 stars · "Waking up above the mist with views of the ridge was unforgettable..."

* Elena Rostova · September 2026 · 5 stars · "Fast wifi made working remotely a breeze..."

* Hannah Lin · August 2026 · 5 stars · "Every architectural detail feels intentional..."

* David Park · July 2026 · 5 stars · "Self check-in was effortless..."

**Things the pages show** (stays, menu items, products…)

## 4. What does each section do?

**Listing Detail**

- Listing Detail  
- Header, logo: goes to /  
- Header, search pill: nothing, just shows it  
- Header, "Become a Host", globe, menu: nothing, just shows them  
- Photos, "Show all photos" button: nothing, just shows it  
- "Share" button: nothing, just shows it  
- "Save" button: the heart turns full or empty when clicked. Not saved after reload.  
- "Reserve" button: shows "Thanks\! This is a demo — no booking was made."  
- Review cards: nothing, just shows them  
- More to explore cards: nothing, just shows them  
- Footer links: nothing, just shows them

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px for the Header and Photos. 80px for the main content area.  
- Space between sections: 40px between the Header and the Photos. 48px between the Photos and the Title. Sections in the left column are split by a thin line with 32px above and below.  
- Space between cards (gap): 8px between photos, 16px between review cards, 24px between amenity items.  
- Widest content: 1120px for the main content (left column about 680px, reservation card about 340px).  
- Cards in one row: Photos: 1 big picture on the left and 4 small pictures on the right. Review cards: 2 per row. More to explore: 3 cards in a row.  
- Other rules:  
- The Photos block is about 400px tall  
- The reservation card is about 340px wide with 12px corners and a soft shadow  
-  Corners: 12px on the reservation card and review cards, 8px on the "Reserve" button and the rare find notice  
- The "Reserve" button is full width of the reservation card  
- This page is designed for a computer only (1440px)  
-  Follow the Figma design for colors and fonts

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.