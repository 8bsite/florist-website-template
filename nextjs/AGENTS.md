# AGENTS.md: florist website template (Next.js)

Website for a florist or flower shop with delivery, standing orders, events and workshops, as a Next.js 16 App Router project: TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the interactive parts use:
  - `components/sections/Navigation.tsx` (client component: menu, hide on scroll, `--nav-h`): `.nav__menu` `.menu__close` `.menu__links`
  - `components/ui/OpeningSection.tsx` (adds `is-off` when the first screen is out of view): `.op__hold`
  - `components/ui/ContactForm.tsx`: `.ct__form` `.ct__done`
- `style={{ '--len': '17' }}` = characters in that display line, spaces included: `Moth and Marigold` is 17, `after five` is 10, `rooms in bloom` is 14, `goodnight` is 9, `dear marigold` is 13.
- The brand marks in the nav and the footer are drawn from simple shapes (an inline SVG and three CSS blocks), not images: recolour them through the CSS variables, or replace them with your logo.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #eecbc0 (blush page background and cards), `--color-2` #331917 (chocolate text and dark sections), `--color-3` #fc72c4 (hot pink script lines and button hover), `--color-4` #a0146c (magenta workshop band, distance pins and second script colour); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, social, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it (no image: drop `openGraph.images`, set `twitter.card` to `summary`).
- Order for tonight buttons in the nav, the phone menu and the first screen: now `#contact`; owner's target: your online shop or order page URL (or keep the order form in contact).
- Build a bouquet from the bench (under the stem list): now `#contact`; owner's target: your shop's product page or order form URL.
- Start the Jar / Start the Mantel / Ask about the Lobby in standing orders: now `#contact`; owner's target: the sign-up or subscription checkout URL of each order.
- Plan an event buttons (first screen and events): now `#events` and `#contact`; owner's target: your event enquiry form or booking URL.
- Save a seat in the workshops section: now `#contact`; owner's target: your workshop booking or ticket URL.
- See every arrangement (row link under arrangements) and Instagram in the footer: now https://www.instagram.com/; owner's target: your Instagram profile or portfolio URL.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `contact`, `date`, `budget`, `note`) sends nothing: it checks the fields, shows the thank-you line and clears the form in `onSubmit`. Connect a service there (Formspree: post `new FormData(form)` to `https://formspree.io/f/<id>` before `setDone(true)`), or delete the form.
- The name Moth & Marigold (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (27, Unsplash: opening 1, season 6, work 6, dusk 5, events 6, school 1, notes 1, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Address and city: "418 Whitaker Street, Savannah, GA 31401" (phone menu, contact, footer), "Whitaker Street" (opening statement and closing line, on the bench intro, dusk delivery "The last cut", growers scale), Savannah in the title, meta description and "© 2026 Moth & Marigold, Savannah" (footer).
- Opening hours: "Tue-Sat, 11 am to 9 pm" (phone menu, contact, footer); collection "any time from eleven to nine", ready "an hour after you place them" (FAQ).
- Phone (912) 000-0000 and emails orders@ / marigold@mothandmarigold.example (menu, notes, contact, footer), placeholders.
- Delivery window and rules: delivered between five and nine (opening taglines, dusk heading, standing orders footnote, meta description); order by three in the afternoon, Tuesday to Saturday (dusk intro, FAQ); "we text ten minutes ahead", flowers left in the shade with water (dusk); "two vans, eleven neighbourhoods", Midtown first, islands last (dusk); the islands on Fridays (standing orders, FAQ); delivery $12, free on standing orders (FAQ); the neighbourhoods Historic District, Ardsley Park, Thunderbolt, the Southside, Tybee (FAQ).
- Sourcing claims: "grown within two hundred miles" (opening, growers heading, meta description), "nothing flies in" (growers), growers' trucks every Tuesday (on the bench intro), foraging "with permission" on the Isle of Hope (growers).
- Grower names, towns and distances: Ogeechee Flower Co., Richmond Hill, 22 mi; Bluff Road Farm, Ridgeland, 38 mi; Three Pines Growers, Statesboro, 64 mi; Sand Hill Nursery, Aiken, 128 mi; Ocmulgee River Farm, Macon, 168 mi; Isle of Hope, 9 mi; our own beds, 0 mi (on the bench, growers). They are invented names that may match real farms.
- Stem prices: $6, $3, $5, $8 a branch, $7 and $6 a length (on the bench).
- Standing orders: The Jar $45 a week, twelve to fifteen stems, weekly or every other week, jar refills; The Mantel $85 a week; The Lobby from $240 a week, twice a week, vessels on loan; Tuesday or Friday; skip or pause with a text (standing orders).
- Events: weddings from $4,500, six months ahead; dinners and openings from $1,200, three weeks ahead; installations quoted after a site visit (events); six months for April to June and October, three months otherwise, at most two weddings a weekend (FAQ); build on site, strike after the last guest, compost (events).
- Clients and past work: "The Mercer dinner" (forty feet of table, Jones Street, September), a kitchen in Ardsley Park ("every Friday since 2023"), "The Collins wedding" (twelve bouquets, Tybee Island, May), "The Drayton lobby" (twice a week, Drayton Street), a mantel in Gordonston (December), a memorial on the Isle of Hope (March) (arrangements).
- Workshops: Thursdays, eight seats, two hours, "a glass of something cold"; dates Thu 15 Oct, 22 Oct, 5 Nov, 19 Nov (2026 in the datetime attributes), prices $85, $95, $110, $90, seats left 3, 5, 8, 6 (night school).
- Care column: post dates "3 October", "19 September", "5 September", the reader "Wilting, in Thunderbolt", the signature "Marigold" (notes).
- Promises and methods: "one pair of hands makes each order", "never cellophane, never foam", cards written in ink (dusk delivery); no floral foam, everything reused or composted (FAQ); flowers last five to ten days, a care card with every order (FAQ); sympathy flowers the same day (FAQ); "a person answers" the phone (FAQ); "we'll call before five" (contact form thank-you message).
- Budget options $60, $90, $150 in the contact form.

## Known limits
- The phone menu needs JavaScript; without it the button cannot open the overlay, and the links stay reachable in the footer.
- Long words in the width-filling wordmark need the `--len` value updated, or the line overflows or looks small.
- The motion is timed in the CSS for six stems with six photos on the bench, five dusk panels, six event photos and seven growers: a different count needs the nth-of-type rules, the `--panels` value and the animation ranges of that scene updated (`styles/scenes/`), or the frames, the track and the markers fall out of step.
- Without CSS scroll-driven animations (Firefox today) or with reduced motion on, the dusk panels stand as a vertical stack instead of a sideways track, and every other section shows its finished layout.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Moth & Marigold left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #eecbc0, `primary` or `on-surface` #331917, `tertiary` #fc72c4, `secondary` #a0146c. Fonts: `font-tiktok-sans`, `font-brygada-1918`, `font-playwrite-us-trad`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
