# Changelog

Record meaningful changes here. Date released versions when they are approved.

## [1.2.1] - 2026-12-14

### Changed

- Redesigned the landing page Quick Access section as left-aligned cards without shadows that each work as one link, with a gray hover state.
- Redesigned the landing page Manual Guides section as a narrower bordered list of links; each row shows an icon, the title with an arrow beside it, a description, and an `Open guide` label so rows do not read as an accordion.
- Changed both sections to flat white and slate backgrounds and removed the Reference and For contributors badges; Draft badges remain.
- Moved the landing page About text into the footer, which now carries the `about` anchor used by the header and footer links.
- Changed the landing page Contributors to three side-by-side cards with DiceBear avatars (seeded by initials) instead of gradient banners.
- Changed the landing page footer to a white footer with the PAP logo, `Profiles Asia Pacific`, a one-line site description, and section links, replacing the tagline.
- Changed the landing page back-to-top button to white.
- Changed the landing page header title from `PAP SOP Manual` to `Profiles Asia Pacific` to match the footer.
- Updated the design system with the new landing section patterns.

### Fixed

- Fixed the SOP Template link on the landing page opening the team list document instead of the SOP Template page.

## [1.2.0] - 2026-12-11

### Fixed

- Site navigation now shows the correct Help Desk link in place of
  the outdated Implementation Workflow, Job Order Creation and
  Version Control Practice links
- Landing page header nav now sits beside the search bar

## [1.1.9] - 2026-12-11

### Added

- Added a supported systems row (GoPick, DiscFlow, AC-Local) with logos and short descriptions to the landing page hero.
- Added the GoPick, DiscFlow, and AC-Local (People Dynamics) logo images to `shared/images/`, shown solid white on the dark hero.
- Added a `Scroll down` link with a bouncing double-chevron icon at the bottom of the hero that jumps to Quick Access.

### Changed

- Changed the landing page hero to a centered layout with `Standard Operating Procedure` as a smaller subtitle line under `Profiles Asia Pacific`.
- Removed the hero description paragraph and the `Explore the Manual` and `Learn more` buttons; the `Scroll down` link and the header navigation cover the same destinations.
- Changed the landing page header to a compact white bar with links next to the logo, hover tone steps, and a wide gray search field on the right.
- Enlarged the hero system logos to 48px tall (64px on larger screens).
- Changed the hero background to a navy-to-teal gradient and the `Profiles Asia Pacific` heading to cyan.
- Updated the design system landing page patterns to match the new hero.

## [1.1.8] - 2026-12-11

### Added

- Added Ian Cedric Ramirez as a Jr. Full Stack Developer to the Assessment Center Dev Tree.

### Fixed

- Fixed the Dev Tree developer row leaving a fourth member alone on a new row; four members now display in a two-column grid with matching connectors.

## [1.1.7]

### Added

- Added the missing favicon to the Teams page.
- Added a `data-reveal` marker so a block can animate as a single unit, and applied it to the Teams cards, the Glossary search panel, and the landing page contributor cards.

### Changed

- Changed the scroll reveal from a CSS transition to a keyframe animation.
- Changed the first reveal on each page to start after the page has loaded and painted.
- Pinned Tailwind on the Teams page to 4.3.5 to match the other pages.

### Fixed

- Changed AC Local to Assessment Center
- Fixed scroll reveal intermittently not animating on the Teams and Structure pages.
- Fixed the Teams page not loading the scroll reveal script.
- Fixed the Glossary search panel not animating with the rest of the page.
- Fixed the landing page contributor roles animating separately from their cards.
- Fixed the landing page "View teams" link opening the team list document instead of the Teams page.
- Removed the duplicate Teams entry from the site navigation.

## [1.1.5]

### Maintenance

- Improved consistency across the Documentation, SOP Template, Structure, and Help Desk pages.
- Refined shared JavaScript behavior for static page navigation.
- Applied code formatting and validation checks.

## [1.1.4] - 2026-12-10

### Changed

- Converted the Help Desk and Structure documentation from Markdown-based content to directly embedded HTML.
- Embedded the Documentation and SOP Template content directly into their respective HTML pages.
- Improved static page navigation and table-of-contents initialization by removing inline scripts and reusing shared JavaScript.

### Maintenance

- Improved consistency across the Documentation, SOP Template, Structure, and Help Desk pages.
- Refined shared JavaScript behavior for static page navigation.
- Applied code formatting and validation checks.

### [1.1.4]

## Fixed

- Changed AC Local to Assessment Center
- Restored Mermaid process flow diagram rendering on the SOP Template page.

### [1.1.3]

## Fixed

- Fixed the link pathing of the script links in Teams Page
- Fixed merged conflicts

### [1.1.2]

## Added

- Added team section chips to the Teams hub cards.

## Fixed

- Added the required asset directories for the Teams, AC Local, and DiscFlow pages.
- Aligned the folder structure with the GitHub Actions file structure validation to prevent missing directory errors.
- Fixed the footer not reaching the bottom or right edge on narrow screens.
- Removed the "PAP SOP MANUAL" eyebrow from the Teams page.

## Fixed

- Added the required asset directories for the Teams, AC Local, and DiscFlow pages.
- Aligned the folder structure with the GitHub Actions file structure validation to prevent missing directory errors.
- Fixed the footer not reaching the bottom or right edge on narrow screens.
- Removed the "PAP SOP MANUAL" eyebrow from the Teams page.

#### Added

- Added the Level 3 AC Local Team overview page.
- Added AC Local Team documentation pages for:
  - Dev Tree
  - Job Order Creation
  - Job Order Workflow
  - Projects
    - Version Control Practice
- Added shared team-page rendering functionality using structured team data.
- Added project directory navigation and project-specific version control views.
- Added workflow diagrams and structured workflow documentation.
- Added the AC Local Team Dev Tree with its documented levels.
- Added the required asset directories for the Teams and AC Local Team pages.

### Updated

- Improved Teams page card layouts, proportions, alignment, and mobile responsiveness.
- Refined AC Local Team page layouts and navigation.
- Converted team-page styling to Tailwind utilities.
- Updated team-page script references and repaired internal page links.
- Unified icon styling across AC Local Team pages.
- Updated team records and site documentation to reflect the Teams structure.

### Fixed

- Corrected broken links and navigation paths across AC Local Team pages.
- Fixed team-page script loading references.
- Aligned the page folder structure with the GitHub Actions file-structure validation requirements.
- Added the required asset directories for the Teams, AC Local, and DiscFlow pages.
- Aligned folder structure with the GitHub Actions file structure validation to prevent missing directory errors.
- Fixed the footer not reaching the bottom or right edge on narrow screens.
- Removed the "PAP SOP MANUAL" eyebrow from the Teams page.

## [1.1.1]

### Updated

- Grouped Documentation, Structure, and the draft SOP Template cards under a new Manual Guides landing-page section.
- Added separate header links to the Quick Access and Manual Guides sections.
- Applied alternating light gradients across the landing-page content sections.
- Clarified the landing-page introduction and renamed the Quick Access section heading.
- Aligned the landing-page header content within the same centered max-width container used by GoPick Manual.
- Kept the search control inside the centered header container.
- Matched the landing-page search trigger to GoPick Manual's compact header control while preserving the wider trigger on deeper pages.
- Removed Glossary from the landing page's desktop header while retaining its mobile-menu link and card.
- Removed the standalone Implementation Workflow, Job Order Creation, and Version Control Practice HTML pages; kept their Markdown source entries in the table of contents and removed obsolete HTML links from the README and structure references.
- Grouped Documentation, Structure, and SOP Template under Manual Guides in the sidebar; aligned Manual links with Quick Access and removed global process links until team pages are ready.
- Added a Back to top control to the landing page and removed hard-coded footer years from manual pages.
- Added a sample Help Desk request-handling draft with placeholders for unconfirmed support channels, priorities, and escalation details.
- Reworked the landing-page hero with updated messaging, a decorative grid, revised CTA styling, and a Learn more link to About.
- Replaced the header book icons with the PAP logo and used the supplied small logo as the PNG favicon across the landing and manual pages.
- Removed the hero logo and circular glow, split the title across two lines, accented the brand line in blue, and matched the primary CTA to the logo's blue.
- Added a shared fade-up reveal for page headings, section copy, Markdown blocks, interactive cards, and individual glossary entries, with reduced-motion support.
- Added the responsive Teams landing page with AC Team and DiscFlow Team cards and page asset placeholders.
- Refined team cards with verified descriptions, full-card links, aligned actions, visible keyboard focus, restrained hover and arrow motion, and reduced-motion support.
- Updated team navigation and documentation to use the DiscFlow page route and spelling.
- Kept the desktop sidebar sticky within its page column so it stops before the footer without scroll-triggered resizing.
- Renamed the Quick Access section anchor and updated the links that target it.
- Replaced the Quick Access subtitle and Draft notice with a single approval-status sentence.
- Showed the Ctrl K shortcut on the landing-page search trigger at desktop widths while preserving inner-page behavior.
- Made the six Quick Access and Manual Guides cards fully clickable with card-wide keyboard focus.
- Changed the Teams badge to Draft, removed contributor card hover styling and ordinal badges.
- Reduced interactive-card hover movement, feature-icon motion, and shadow strength.
- Corrected repository guidance to reflect runtime Markdown rendering and shared custom stylesheets.
- Documented the current landing-page hero, CTA, card-hover, and search-shortcut patterns in the design system.
- Added the shared SVG favicon to the landing page and all inner-page entry points.
- Added a PNG favicon fallback alongside the existing SVG favicon.
- Pinned Tailwind's browser CDN to version 4.3.5.
- Distinguished Reference, For contributors, and Draft badges by purpose and color.
- Documented the landing-page badge colors and updated the Tailwind CDN reference.

### Fixed

- Removed the overlapping link and card focus rings while keeping a keyboard-only card outline.
- Prevented Teams from also highlighting Documentation in the sidebar.
- Routed the landing-page Teams card through the same Markdown viewer as the sidebar.
- Limited manual search to page titles and descriptions, excluding unrelated navigation and section headings.

## [1.1.0]

### Fixed

- Limited the Glossary table of contents to category headings, removed per-term click highlights, and positioned direct term links below the top of the viewport.
- Removed visible Markdown loading copy and delayed the footer until Markdown and diagram rendering finish to prevent layout jumps.
- Renamed the shared diagram script to `diagram-renderer.js`.
- Corrected the staging glossary links to use the glossary's `18-stg` anchor.
- Kept Markdown documents readable when the diagram renderer fails to load or render.
- Improved sidebar navigation scrolling across documentation pages.
- Kept the desktop sidebar available and scrollable while the footer is in view.
- Added independent scrolling to the left sidebar to prevent it from extending beyond the viewport.
- Hid visible sidebar scrollbars while preserving scrolling functionality.
- Prevented sidebar scrolling from affecting the main content area.
- Removed the global scrollbar-hiding class to preserve the main page scrollbar.
- Re-added a direct Glossary link to the landing page navigation.

### Updated

- Moved the SOP template sample link from the footer into the landing-page feature cards.
- Added feature cards for all pages in the manual table of contents.
- Aligned page folders, sidebar links, and landing-page features with the seven top-level table-of-contents entries.
- Limited Manual navigation to the seven remaining page indexes and added a landing-page card for the reusable SOP template.
- Renamed the product display name to PAP SOP Manual across the site and documentation.
- Applied consistent sidebar scrolling behavior to Glossary, Requests and Ownership, Development and Validation, and Information and Documentation.
- Added a shared Back to top link on all documentation pages, positioned above the mobile navigation control and revealed after scrolling down.
- Kept the header visible and sharp while blurring page content behind the shared search dialog.

## [1.0.9]

### Fixed

- Fixed table-of-contents highlighting for deep links targeting hidden headings inside [data-topic-navigation] by mapping them to the closest preceding listed heading.
- Applied hidden-heading fragment mapping to both initial highlighting and scroll tracking.
- Added a 150ms scroll-idle fallback for browsers that do not support the scrollend event.
- Cleared pending clicked targets after scrolling settles so the active TOC highlight correctly follows manual scrolling.

## [1.0.8]

- Refactored static.yml

## [1.0.7] - 2026-11-25

### Fixed

- Use the GitHub Pages v4 upload and deployment actions in separate jobs so deployment starts after the artifact upload job completes.

## [1.0.6]

### Updated

- Added stable numbered glossary anchors and superscript links on manual pages.
- Synced the Markdown and rendered glossaries to the supplied term list, retaining IT as #4 for existing references and keeping numbered entries in order.
- Kept the Glossary table of contents synchronized with search and category filters.
- Kept a clicked table-of-contents target active while smooth scrolling settles, preventing active-link flicker.
- Matched the Glossary page to the shared documentation layout and added Glossary links beside Home in inner-page headers.
- Added a responsive glossary with search and category filters.
- Centered the PAP SOP Manual footer branding above the copyright notice and removed footer navigation links.
- Added a shared search dialog with page and heading results and Ctrl/Cmd+K support across the homepage and documentation pages.
- Rebuilt the mobile navigation as a left slide-in drawer with grouped sections, an active-page highlight, and "Soon" badges for pages not yet available.
- Added a desktop documentation layout to the Manual Contents and Content Template Sample pages: a left sidebar with grouped page links and an "On this page" list that highlights the section being read.
- Built the sidebar and the mobile drawer from one shared list in `shared/scripts/site-nav.js`, so a new page is added in one place.
- Show the mobile menu button and drawer below the large breakpoint, where the sidebar takes over.
- Added the mobile navigation to the Content Template Sample page.
- Moved the drawer slide, backdrop fade, and section scroll offset into Tailwind classes.

## [1.0.6]

### Updated

- Added stable numbered glossary anchors and superscript links on manual pages.
- Synced the Markdown and rendered glossaries to the supplied term list, retaining IT as #4 for existing references and keeping numbered entries in order.
- Kept the Glossary table of contents synchronized with search and category filters.
- Kept a clicked table-of-contents target active while smooth scrolling settles, preventing active-link flicker.
- Matched the Glossary page to the shared documentation layout and added Glossary links beside Home in inner-page headers.
- Added a responsive glossary with search and category filters.
- Centered the PAP SOP Manual footer branding above the copyright notice and removed footer navigation links.
- Added a shared search dialog with page and heading results and Ctrl/Cmd+K support across the homepage and documentation pages.
- Rebuilt the mobile navigation as a left slide-in drawer with grouped sections, an active-page highlight, and "Soon" badges for pages not yet available.
- Added a desktop documentation layout to the Manual Contents and Content Template Sample pages: a left sidebar with grouped page links and an "On this page" list that highlights the section being read.
- Built the sidebar and the mobile drawer from one shared list in `shared/scripts/site-nav.js`, so a new page is added in one place.
- Show the mobile menu button and drawer below the large breakpoint, where the sidebar takes over.
- Added the mobile navigation to the Content Template Sample page.
- Moved the drawer slide, backdrop fade, and section scroll offset into Tailwind classes.

## [1.0.5]

### Updated

- Confirm 2 processes documented with upper management
- Added the new changes to flow on JO lifecycle

## [1.0.4]

- Edited static.yml for auto deploy, fixes removed css styles build

## [1.0.3]

- Added the PAP SOP Manual landing page with a skip link, hero, three resource cards, and Contributors section.
- Added shared header and footer navigation, including a mobile menu, with links to the page sections.
- Added a mobile-first layout with stacked buttons, larger tap targets, and full-width footer links.
- Updated color tokens to a blue and cyan palette with brand tokens for light and dark themes.
- Switched page icons from inline SVGs to the Boxicons library.
- Added an HTML manual contents page with procedure summaries, source links, and visible draft statuses.
- Added forward lift, blue-to-cyan gradient hover states, and icon motion to feature and contributor cards.
- Animated the mobile navigation sheet and staggered its links, with reduced-motion support and Escape-key focus restoration.
- Added shared hover, keyboard focus, and reduced-motion styles for links and buttons.
- Reduced footer padding for a more compact footer.
- Started tracking the generated stylesheet in git so the site renders without a local build.
- Updated the design system documentation to match the new tokens, navigation, and interactions.
- Replaced the local Tailwind build with the CDN browser build and removed the generated CSS files.
- Organized shared component setup and scripts under `shared/`.
- Added a floating mobile menu and sticky desktop header navigation.
- Moved design-system documentation into `docs/design/`.

## [1.0.2]

- Centralized documentation navigation and numbered jargon definitions, simplified the structure reference, and recorded documentation rules with top-to-bottom diagram guidance.
- Job Order discovery records organized into process references and supporting discovery records, with documentation navigation and developer and QA onboarding links.
- Initial HTML, CSS, and JavaScript scaffold with Home, Process Library, and About pages.
- Shared assets and About-page asset folders.
- README, Code of Conduct, structure sample, security policy, and pending license notice.
- Pull request and issue templates for repository collaboration.
- Draft documentation lifecycle SOP, contributor onboarding, AC Local deployment example, and reusable SOP template.

## [1.0.1]

- Introduced centralized design tokens for colors, typography, borders, and surfaces.
- Added light and dark theme variables.
- Added reusable button, badge, card, and link styles.
- Added Tailwind CSS v4 build configuration.
- Standardized typography and component styling.
- Improved the maintainability of shared design resources.

## [1.0.0]

- Added Pull Request checks for changelog versions and site conventions.
- Grouped related PR checks to share setup and limited the Pages artifact to site files.
