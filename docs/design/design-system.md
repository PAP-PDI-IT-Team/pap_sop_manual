# Design System

The site uses Tailwind CSS utilities from the Tailwind browser CDN and Boxicons
from its CDN. It has no generated CSS bundle, but it does use the shared
custom stylesheets `shared/css/site.css` for site presentation and
`shared/css/markdown-content.css` for rendered manual content. Prefer existing
Tailwind utilities and shared styles over adding new stylesheets. The site
depends on CDN resources and requires an internet connection.

## Guidelines

- Use Tailwind utility classes directly in markup for layout, spacing, colors,
  typography, and responsive behavior.
- Keep shared component setup in `shared/components/` and reusable behavior in
  `shared/scripts/`. Each page should load only the files it needs.
- Keep page-specific scripts and styles beside that page under
  `pages/<name>/assets/`.
- Avoid adding a custom CSS file until a design need cannot be met clearly with
  existing utilities.
- Use semantic headings, landmarks, and buttons. Keep keyboard focus visible
  and give icon-only controls accessible names.
- Use the native `<dialog>` element for modal navigation and keep its control
  button's `aria-expanded` state synchronized.
- Keep the About cards at a consistent minimum height. Use restrained hover
  states across content cards and reduced-motion-aware card and mobile-menu
  animations.
- Keep active documentation navigation and important links in the established
  blue and cyan palette. Use blue badges for reference material, cyan badges
  for contributor guidance, and slate badges for status labels such as Draft.
- Keep manual-page copy and previous/next controls compact, keyboard
  accessible, and aligned with the page title.
- Give every clickable left-sidebar entry its own page. Keep the dynamic page
  TOC on the right for headings within that page.

## Landing page patterns

- Use `shared/images/logo-big.png` as the site-header mark and
  `shared/images/logo-small.png` as the PNG favicon. Keep the site logo out of
  the landing-page hero.
- Give the landing-page header a plain white `h-14` bar with no border, blur or
  shadow. Put the `size-7` logo and `Profiles Asia Pacific` title on the left, followed directly by
  `text-sm` `text-slate-700` links with `px-3 py-2` and a `hover:bg-slate-100`
  tone step. Put the search trigger on the right as a borderless `h-9`
  `rounded-lg` `bg-slate-100` field (`sm:w-64 lg:w-72`) with a white shortcut
  badge in the text face. Inner pages keep their own headers.
- Give the hero a `bg-gradient-to-br from-slate-950 via-sky-950 to-teal-900`
  background.
- Center the hero content. Keep `Profiles Asia Pacific` as the large heading
  line in `text-cyan-200`, with `Standard Operating Procedure` as a smaller
  white line (`text-xl sm:text-2xl font-medium`) inside the same `h1`.
- Below the heading, show the supported systems (GoPick, DiscFlow, AC-Local)
  as a three-column list that stacks on small screens, separated from the
  heading by a `border-white/10` rule. Each item shows its PNG logo from
  `shared/images/` rendered solid white (`brightness-0 invert`) at 48px tall (64px from `sm`)
  in a fixed-height row, then the system name and a one-line description. The
  items are not links.
- Below the systems list, show a `Scroll down`
  link with a bouncing `bx-chevrons-down` icon that targets `#quick-access`.
  Disable the bounce under reduced motion.
- Keep the decorative hero grid at 48px spacing with white 8%-opacity lines
  and 40% layer opacity. Keep the grid hidden from assistive technology and
  behind the content; do not add a circular glow layer.
- Lay out the landing-page Quick Access section as a left-aligned heading
  over a `sm:grid-cols-2 lg:grid-cols-3` grid of whole-card links: white,
  `rounded-xl`, `border-slate-200`, no shadow, a plain `text-2xl` icon, a
  `text-sm` description and an action line with an arrow. On hover the card
  turns `bg-slate-50` with a `border-slate-300` border and the arrow moves
  right; there is no lift or shadow.
- Lay out the landing-page Manual Guides section on `bg-slate-50` as one
  bordered `rounded-xl` white list, at most `max-w-3xl` wide, split by
  `divide-slate-200`. Each row is a link: a 20px icon, the title followed
  directly by an arrow (the title underlines on hover), a one-line
  description, and an `Open guide` label on the right from `sm`. Do not place
  a lone arrow at the far right of a row; it reads as an accordion toggle.
- Give the landing Contributors section (`id="contributors"`) a white
  background with its heading and intro above a `sm:grid-cols-3` row of cards. Each card is a
  white `rounded-xl` `border-slate-200` box with a centered 80px DiceBear
  `notionists` avatar (`https://api.dicebear.com/9.x/notionists/svg`, seeded
  with the person's initials, never the full name, on `f1f5f9`), the name as
  an `h3`, and the role in `text-sm text-slate-500`.
- Give the landing page a white footer with a `border-slate-200` top border:
  the `logo-big.png` mark beside `Profiles Asia Pacific` and the one-line
  site description (the `about` anchor) on the left, the section links styled like the header
  links on the right, and the copyright line below. Inner-page footers keep
  their own style.
- Style the landing back-to-top button white with a `border-slate-200` border,
  `text-slate-700`, and `hover:bg-slate-50`.
- Mark draft pages with a small `rounded-md bg-slate-100 text-slate-600`
  `Draft` badge beside the title. Do not add Reference or audience badges.
- On inner pages, hover-capable devices give interactive cards `translateY(-2px)` without
  scaling, border color `#67e8f9`, and shadows
  `0 10px 20px rgb(8 145 178 / 14%)` and `0 3px 8px rgb(37 99 235 / 8%)`.
  Keep the `::before` tint fade and move feature icons with `translateY(-1px)`.
  Card transform, border, and shadow transitions are 200ms; the tint fade is
  220ms. Reduced-motion settings disable the transforms and transitions.
- Use `shared/scripts/scroll-reveal.js` across every page. Reveal page headings,
  section paragraphs, Markdown blocks, interactive cards, and glossary entries
  individually as they enter the viewport. Use a 16px upward offset and a
  500ms ease-out opacity and transform transition. Show content immediately
  without motion when reduced motion is requested. Keep cards and glossary
  entries as single reveal units rather than animating their nested text.
- Show the landing-page `Ctrl K` hint from the `md` breakpoint up, using a
  slate-100 background against the white search trigger. Keep it hidden on
  mobile; inner pages retain their existing `sm` breakpoint and white hint
  background.

## Teams page patterns

- Use a two-card layout for AC Team and DiscFlow Team, with the cards side by
  side at wider widths and stacked on narrow screens.
- Preserve AC's burgundy and red identity and DiscFlow's navy and teal identity.
  Keep decorative rings and lighting subtle behind each card's content.
- Keep each card as a full-card link with a visible inset keyboard focus ring.
  Align the icon, identifier, heading, supporting copy, and bottom action in
  the same structure across both cards.
- Use only team details supported by project records. Keep undocumented
  responsibilities and systems described as undocumented.
- On hover-capable devices, lift team cards by 2px and move the action arrow by
  4px without scaling the icon. Respect reduced-motion preferences.
- Keep the desktop sidebar sticky within its page column so it stops before
  the footer; do not resize or reposition it from a scroll handler.

## External resources

| Resource                   | URL                                                                    | Purpose                                      |
| -------------------------- | ---------------------------------------------------------------------- | -------------------------------------------- |
| Tailwind CSS browser build | `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5`              | Generates utilities from classes in the page |
| Boxicons                   | `https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css`                | Icon font used by the landing page           |
| Marked                     | `https://cdn.jsdelivr.net/npm/marked@15.0.7/marked.min.js`             | Parses Markdown into HTML                    |
| DOMPurify                  | `https://cdn.jsdelivr.net/npm/dompurify@3.2.4/dist/purify.min.js`      | Sanitizes rendered Markdown HTML             |
| Mermaid                    | `https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs` | Renders diagrams in documentation            |

These resources require an internet connection. If offline support becomes a
requirement, revisit the delivery approach and document the added local assets.
