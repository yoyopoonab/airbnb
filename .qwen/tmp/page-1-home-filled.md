# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already have.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

<!--
Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

EXAMPLE
- Home
  - Address: /
  - Tab title: Weekend Stays
  - For: showing stays you can book this weekend
- Stay details
  - Address: /stay
  - Tab title: Stay details · Weekend Stays
  - For: showing one stay with its price and rating
-->

- Page 1: Home
  - Address: /
  - Tab title: Home
  - For: the main homepage showing search, stays, and inspiration sections.
- Page 2:
  - Address:
  - Tab title:
  - For:
- Page 3:
  - Address:
  - Tab title:
  - For:

## 2. Do you have a Figma link for each page?

<!--
Paste the link to the WHOLE PAGE FRAME, not to one part.
In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.
No link for a page? Write: none

EXAMPLE
- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- About: none
-->

- Page 1: https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1362-4321&t=yfBFtphnILnWf3gW-4
- Page 2:
- Page 3:

## 3. What sections does each page have?

<!--
Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

EXAMPLE
Home
1. Header: logo text "Weekend Stays", links "Home" and "About"
2. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button
3. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)
4. Footer: "© 2026 Weekend Stays"
-->

**Page 1**

1. Header: Airbnb logo on the left. Navigation links: "Discover", "Review", "Plan with AI", "Featured Stay". On the right: "USD" and "Sign in" button.
2. Where to?: Title "Where to?" with category tabs: "All Stays", "Hotel", "Villas", "Services", "Experiences". Search bar below with "Where", "Check-in", "Check-out", "Who" and a round search button.
3. Hero: Banner with title "Plan your kind of trip", subtitle about custom stays, and a "Start a trip with AI" button.
4. Guide cards: Two cards — "Where the best Paris hosts stay" and "Inside Kyoto's quiet cedar machiyas", each with a "Read now" button.
5. Explore the world's most stunning stays: Title with 4 gradient cards — "World", "Europe", "Asia", "Americas".
6. Recently viewed: Title with 4 stay cards (Kyoto Cedar Villa, Cotswolds Stone Cottage, Nordic Glass Cabin, Victoria Peak Suite) showing name, location, rating, and price.
7. Ways to experience Kyoto & beyond: Title with 4 stay cards (Hinoki Cedar Bath Stay, Moss Garden Walk, Ubud Bamboo Retreat, Big Sur Forest Cabin).
8. Partnership banner: "Beyond summer: 12 autumn coastal cottages" with "View now" button.
9. Editorial guide: "7 perfect days in Florence" with "Read now" button.
10. More to explore: Title with 3 article cards (architectural ryokans, family-friendly countryside homes, Nordic glass cabins guide).
11. Dream Your Next Trip: Title with 4 destination cards — "Nusa Dua, Bali", "Kyoto, Japan", "Paris, France", "Positano, Italy".
12. Footer: 4 columns — "Support", "Hosting", "Explore", "Airbnb" with links. Bottom line: "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap".

**Page 2**

1.
2.
3.

**Page 3**

1.
2.
3.

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

- Kyoto Cedar Villa · Higashiyama, Kyoto · rating 4.94 · $240 night
- Cotswolds Stone Cottage · Bibury, UK · rating 4.88 · $195 night
- Nordic Glass Cabin · Selfoss, Iceland · rating 4.93 · $290 night
- Victoria Peak Suite · Mid-Levels, Hong Kong · rating 4.95 · $340 night
- Hinoki Cedar Bath Stay · rating 4.94 (128) · $289 from $240 per night
- Moss Garden Walk · rating 4.91 (94) · $200 from $125 per guest
- Ubud Bamboo Retreat · rating 4.88 (212) · $499 from $360 per night
- Big Sur Forest Cabin · rating 4.89 (76) · $450 from $310 per night

## 4. What does each section do?

<!--
For each thing people can click or type in, write what happens: "section, thing: what it does".
"Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.
A demo action only shows a message. Nothing is really booked or sent.

EXAMPLE
Home
- Header, "About" link: goes to /about
- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Hero, "Dates" button: (left empty on purpose → the AI asks about it)
- Stay list, a stay card: goes to /stay
- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.
Stay details
- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
-->

**Page 1**

- Logo: goes to /.
- Category tabs (All Stays, Hotel, Villas, Services, Experiences): the clicked tab becomes selected. Nothing else changes.
- Search: typing in "Where" and pressing the search button filters stay cards. If none match, show "No stays found."
- "Check-in", "Check-out", "Who": nothing, just show them.
- "Start a trip with AI" button: nothing for now, just show it.
- "Read now" / "View now" buttons: nothing, just show them.
- Heart on stay cards: turns full or empty when clicked. Not saved after reload.
- Stay cards: nothing for now.
- Destination cards (World, Europe, Asia, Americas, Nusa Dua, Kyoto, Paris, Positano): nothing, just show them.
- Footer links: nothing, just show them.

**Page 2**

-
-

**Page 3**

-
-

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

<!--
Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.
The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

EXAMPLE
- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
-->

- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
- Other rules: Follow the Figma design for colors and fonts.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
