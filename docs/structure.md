# Structure

Top-level entries in the [table of contents](table_of_content.md) map to page folders. Nested entries are usually sections on their parent page. Teams is a parent page with one page per team; confirmed projects can later receive pages beneath their owning team. When a page summarizes a Markdown source, keep its HTML content synchronized with that source.

```text
pages/
|-- documentation/index.html
|-- sop-template/index.html
|-- glossary/index.html
|-- help-desk/index.html
|-- structure/index.html
`-- teams/
    |-- index.html
    |-- ac-team/index.html
    `-- discflow-team/index.html
```

The Teams page links to one page per team. Team pages group JO creation, JO workflow, projects, and the development tree. Version-control details belong to the relevant project when practices differ. Add project pages beneath the owning team only after the project list is confirmed.

Reusable site-wide styles, scripts, and images belong under `shared/`. Page-specific assets remain in the owning page folder.

```text
shared/
|-- css/
|   |-- site.css
|   `-- markdown-content.css
`-- scripts/
    |-- layout/
    |   |-- site-header.js
    |   |-- site-nav.js
    |   |-- site-footer.js
    |   `-- mobile-nav.js
    |-- features/
    |   |-- site-search.js
    |   |-- on-this-page.js
    |   |-- page-actions.js
    |   `-- back-to-top.js
    `-- renderers/
        |-- markdown-renderer.js
        `-- diagram-renderer.js
```

Scripts are grouped by role. `layout/` holds the scripts that build the page frame (header, navigation, footer, mobile menu) and load on every page. `features/` holds optional page features that a page loads only when it uses them. `renderers/` holds the scripts that turn Markdown or diagram sources into page content. Put a new script in the folder that matches its role, and keep each page loading only the scripts it needs.
