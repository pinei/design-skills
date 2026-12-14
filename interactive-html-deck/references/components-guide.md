# Components & Markup Reference

Use these semantic HTML patterns with `assets/design-system.css` and `assets/deck-runtime.js`.

## 1. Document & Slides Shell

- Set initial mode on `<html>`: `data-mode="doc"` or `data-mode="slides"`.
- Set initial theme on `<html>`: `data-theme="light"` or `data-theme="dark"`.
- URL overrides supported automatically by `deck-runtime.js`: `?mode=slides#section-id` or `?mode=doc#section-id`.

## 2. Semantic Color Modifiers

- Neutral / Baseline: `.ds-badge`, `.ds-phase--neutral`, `.ds-dot`
- Accent / Primary / New Architecture: `.ds-badge--accent`, `.ds-phase--accent`, `.ds-dot--accent`
- Success / Auto / Safe: `.ds-badge--success`, `.ds-phase--success`, `.ds-dot--success`, `.ds-callout--success`
- Warning / Suggest / Override: `.ds-badge--warn`, `.ds-dot--warn`, `.ds-callout--warn`
- Danger / Breaking / Strict Block: `.ds-badge--danger`, `.ds-dot--danger`, `.ds-callout--danger`
- Purple / Router / Orchestration: `.ds-badge--purple`

## 3. Archetype 1: Phased Interactive Timeline

Container: `.ds-timeline`
- Optional filters: `.ds-filter-btn[data-phase-filter="all|phase-1|phase-2"]`
- Phase columns: `.ds-phase.ds-phase--neutral[data-phase="phase-1"]` and `.ds-phase.ds-phase--accent[data-phase="phase-2"]`
- Selectable milestones: `<button class="ds-milestone">` with `data-detail-meta`, `data-detail-title`, `data-detail-body`, `data-detail-code` (optional). Mark one as `.is-selected`.
- Sibling inspector: `.ds-inspector` inside `.ds-timeline`.

## 4. Archetype 2: Layered Architecture & Hooks

Container: `.ds-arch`
- Layers: `.ds-layer` with `.ds-layer__label`.
- Top routing bar: `.ds-router-bar` with `.ds-node` buttons and `.ds-arrow` connectors.
- Pipeline stages: `.ds-pipeline > .ds-stage > .ds-hooks > button.ds-hook`.
- Any `.ds-node` or `.ds-hook` with `data-detail-title` populates the sibling `.ds-inspector`.

## 5. Archetype 3: Precedence & Composition Matrix

Container: `[data-matrix-scope]`
- Filter buttons: `.ds-filter-btn[data-rule-filter="all|merge|override|strict"]`.
- Rows: `<tr data-rule="merge|override|strict">` inside `table.ds-matrix`.

## 6. Archetype 4: Bento Grid, Copyable Code & Callouts

- Grids: `.ds-grid-2`, `.ds-grid-3` with `.ds-card`.
- Copyable code block: `.ds-code` with `.ds-code__bar`, `.ds-code__copy`, and `<pre><code>`.
- Callouts: `.ds-callout`, `.ds-callout--warn`, `.ds-callout--danger`, `.ds-callout--success`.
