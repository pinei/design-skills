---
name: interactive-html-deck
description: Create interactive HTML presentations and technical explainers that switch seamlessly between scrollable Document mode and fullscreen Slides mode using a bundled editorial Design System (HTML, CSS, JS). Use whenever the user asks to build an HTML presentation, interactive technical document, slide deck, architecture explainer, phased roadmap or timeline visualization, or layered comparison deck in HTML.
---

# Interactive HTML Deck

Build self-contained, editorial-grade interactive HTML presentations that work natively in both scrollable **Document mode** and fullscreen **Slides mode** from the same semantic HTML markup.

## When to Use

- The user wants to explain a technical topic, migration, architecture, roadmap, or comparison as an interactive HTML page.
- The user asks for a presentation that can be read as a structured document or presented as fullscreen slides.
- The user wants interactive visual layouts such as phased timelines, layered routing and hook diagrams, or precedence and composition matrices.
- The user asks to reuse this Design System to generate a standalone HTML deliverable or modular HTML/CSS/JS bundle.

## Bundled Design System Files

Read the bundled assets before generating output so every presentation matches the exact tokens, classes, and interactive behavior:

- `assets/design-system.css`: Full token system (editorial light and crisp dark themes), dual-mode layout engine (`doc` and `slides`), overview grid, print rules, and all component styles.
- `assets/deck-runtime.js`: Zero-dependency vanilla JS controller for mode switching, keyboard and touch navigation, slide overview grid, theme persistence, timeline filtering, architecture node inspection, matrix filtering, and code copying.
- `assets/template.html`: Complete working reference page showing all four layout archetypes and interactive data attributes.
- `references/components-guide.md`: Copy-ready HTML snippet catalog and attribute reference for every component.

## Workflow

1. **Map the topic into 4 to 8 focused sections.** Give every `<section class="ds-section">` a single clear thesis, an eyebrow label, a concise title, and a `data-title` attribute for navigation and the slide overview grid.
2. **Choose the right layout archetype for each section.** Match information shape to visual structure instead of falling back to plain bullet lists:

   - **Hero and KPI Strip (`.ds-hero`, `.ds-kpi-grid`)**: Opening slide or document header with context pills and 3 to 4 key takeaways.
   - **Phased Timeline (`.ds-timeline`)**: Evolution across releases, eras, or project phases with distinct phase color bands (neutral slate for foundation, accent blue for major shift), interactive phase filters, milestone nodes, and a click-to-inspect detail panel.
   - **Layered Architecture and Checkpoints (`.ds-arch`)**: Request or workflow routing, pipeline stages, and attached hooks or checkpoints tagged by semantic mode (`auto`, `suggest`, `gate`) with click-to-inspect details.
   - **Composition and Precedence Matrix (`.ds-matrix`)**: Rules showing how layers, configs, or systems merge (Base + Override -> Resolved Outcome) with filterable semantic merge badges.
   - **Bento Comparison and Code (`.ds-grid-2`, `.ds-grid-3`, `.ds-code`, `.ds-callout`)**: Side-by-side comparisons, before/after blocks, copyable terminal/config snippets, and concise takeaways.

3. **Choose the packaging format.** Default to a **single self-contained HTML file** with `assets/design-system.css` inlined in `<style>` and `assets/deck-runtime.js` inlined in `<script>`, because single-file outputs open reliably offline, attach cleanly to chats or emails, and never break relative paths. Only split into separate `.html`, `.css`, and `.js` files when the user asks for a modular repo structure or multi-page site.
4. **Set the initial view mode.** Set `data-mode="doc"` on `<html>` when the primary use is reading or sharing a guide, or `data-mode="slides"` when the primary use is live presenting. Both modes remain one click (or the `M` key) away.
5. **Respect slide-fit density.** Keep every section concise enough to fit cleanly in a 16:9 laptop viewport during Slides mode. Move deeper notes, command examples, or edge cases into interactive `data-detail-*` attributes so clicking a timeline node or architecture checkpoint reveals depth on demand without cluttering the slide canvas.
6. **Verify before delivering.** Check every item in the validation checklist below.

## Design Rules

- **Keep semantic color discipline.** Use neutral slate for baseline or legacy phases, blue for primary focus or new architecture, emerald for automated or safe outcomes, amber for interactive prompts or overrides, and rose for breaking changes or strict blocks. Avoid decorative rainbow palettes.
- **Pair every interactive diagram with a live inspector.** Both timelines and architecture diagrams should declare `data-detail-title`, `data-detail-meta`, `data-detail-body`, and optional `data-detail-code` on selectable nodes so clicking gives immediate context.
- **Maintain zero runtime dependencies.** Never require npm builds, React, or external JS CDNs to render or navigate the presentation. Use system font stacks with optional non-blocking web font links so offline viewing remains crisp.
- **Ensure keyboard and print readiness.** Keep semantic headings (`h1` once in the hero, `h2` per section) and preserve the HUD controls so `ArrowLeft`/`ArrowRight`, `Space`, `M` (mode), `T` (theme), `G` (grid overview), and `F` (fullscreen) always work.

## Validation Checklist

- Every `<section class="ds-section">` has a unique `id` and a concise `data-title`.
- Interactive timelines include at least one default `.is-selected` milestone so the detail inspector starts populated.
- Interactive architecture diagrams include at least one default `.is-selected` node or hook so the architecture inspector starts populated.
- Precedence matrices use `data-rule` attributes on rows that match their filter buttons.
- HTML opens standalone in a browser with zero console errors, switches cleanly between Document and Slides mode, toggles Light and Dark themes, and displays no horizontal overflow at 1280x720.

## Gotchas

- **Overstuffed slides:** Putting three paragraphs plus a large table inside one `.ds-section` forces vertical scrolling in Slides mode. Split dense topics into two focused sections or move secondary details into click-to-inspect panels.
- **Missing inspector target:** Each interactive `.ds-timeline` or `.ds-arch` container binds to its own `.ds-inspector` descendant. Never share one inspector across separate sections.
- **Hardcoded colors in inline styles:** Avoid inline hex colors inside HTML snippets because they break Dark mode contrast. Always use CSS variables from `assets/design-system.css` (such as `var(--accent)`, `var(--surface-2)`, `var(--text-muted)`).
- **Forgetting print usability:** Long decks are often exported to PDF from Document mode. Avoid hiding critical explanations solely behind collapsed tabs if the user plans to print the document; keep the core takeaway visible on the node itself and put extended examples in the inspector.
