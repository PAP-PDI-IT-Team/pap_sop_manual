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

- Style the primary hero button with `bg-cyan-300` and `text-slate-950`, use
  `hover:bg-cyan-200` and `focus-visible:outline-cyan-300`, and keep its subtle
  cyan glow (`0 0 24px rgba(34, 211, 238, 0.45)`).
- Keep the decorative hero grid at 48px spacing with white 8%-opacity lines
  and 40% layer opacity. Pair it with a cyan-400/20 glow, sized at 36rem and
  blurred with `blur-3xl`. Keep both decorative layers hidden from assistive
  technology and behind the content.
- On hover-capable devices, interactive cards use `translateY(-2px)` without
  scaling, border color `#67e8f9`, and shadows
  `0 10px 20px rgb(8 145 178 / 14%)` and `0 3px 8px rgb(37 99 235 / 8%)`.
  Keep the `::before` tint fade and move feature icons with `translateY(-1px)`.
  Card transform, border, and shadow transitions are 200ms; the tint fade is
  220ms. Reduced-motion settings disable the transforms and transitions.
- Show the landing-page `Ctrl K` hint from the `md` breakpoint up, using a
  slate-100 background against the white search trigger. Keep it hidden on
  mobile; inner pages retain their existing `sm` breakpoint and white hint
  background.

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
