---
name: web-css-grid-flexbox-layouts
description: >-
  Use when: Building responsive card grids, dashboards, holy-grail app shells, or asymmetric editorial layouts. Constructs resilient, intrinsic responsive layouts using CSS Grid, Flexbox, Subgrid, Container Queries, and fluid `clamp()` sizing without brittle media-query guesswork. Produces: Clean CSS/Tailwind layout implementation using Grid, Flexbox, Subgrid, and Container Queries. | Kích hoạt khi cần: Bố cục CSS Grid, Flexbox, Subgrid và Container Queries Hiện đại - Thiết kế bố cục responsive linh hoạt bằng CSS Grid, Flexbox, Subgrid, Container Queries và kích thước động clamp() mà không phụ thuộc vào media-query rời rạc..
---

# Modern CSS Grid, Flexbox, Subgrid, and Container Queries (Bố cục CSS Grid, Flexbox, Subgrid và Container Queries Hiện đại)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Frontend & Web Engineering | **Repository:** `vbc-official/web-css-grid-flexbox-layouts`
> **VI Summary:** Thiết kế bố cục responsive linh hoạt bằng CSS Grid, Flexbox, Subgrid, Container Queries và kích thước động clamp() mà không phụ thuộc vào media-query rời rạc.

## 1. When to Use / Khi nào kích hoạt
- Building responsive card grids, dashboards, holy-grail app shells, or asymmetric editorial layouts.
- Aligning nested card headers, bodies, and footers across sibling grid items using CSS Subgrid.
- Making reusable widgets adapt to their parent container width (sidebar vs. main canvas) via `@container` queries.
- Replacing legacy float, table-display, or JS-measured layout hacks with modern CSS.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Use Flexbox for 1D content-driven distribution (toolbars, navbars, tag lists) and CSS Grid for 2D track-aligned layouts.
- Prefer intrinsic sizing (`minmax()`, `auto-fit`, `clamp()`, `fr`) over hardcoded pixel widths and excessive breakpoints.
- Use `@container` queries for component-level responsiveness and `@media` queries only for page-level shell shifts.
- Always pair `1fr` or flexible Grid/Flex children with `min-width: 0` (or `minmax(0, 1fr)`) to prevent long words or code blocks from blowing out tracks.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Layout Wireframe or Spec** | Target visual structure across mobile, tablet, and desktop viewports, including sticky/scrollable regions. |
| **Content Variability** | Minimum/maximum text lengths, dynamic item counts, and truncation or wrapping rules. |
| **Browser Support Matrix** | Target browser baseline (e.g., Baseline 2023+ for `subgrid` and `@container`) and fallback expectations. |
| **Styling System** | Plain CSS, CSS Modules, Tailwind CSS, or CSS-in-JS. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Choose 1D vs. 2D Layout Primitives
  - Decompose the page into outer 2D Grid regions (header, sidebar, main, aside) and inner 1D Flex rows/columns.
  - Use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) so layouts support LTR and RTL automatically.

### Step 2: Implement Intrinsic Grid Tracks and Overflow Guards
  - Use `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))` for responsive grids that never overflow narrow screens.
  - Replace bare `1fr` with `minmax(0, 1fr)` on columns containing text truncation, tables, or `<pre>` blocks.

### Step 3: Align Nested Card Internals with Subgrid
  - Set `grid-template-rows: subgrid` and `grid-row: span N` on card items so titles, descriptions, and action footers align horizontally across rows.
  - Verify graceful fallback stacking if legacy browsers without Subgrid are in scope.

### Step 4: Scope Component Adaptation with Container Queries
  - Declare `container-type: inline-size` (and optional `container-name`) on wrapper slots.
  - Author `@container (min-width: ...)` rules so components switch between stacked and horizontal layouts independent of viewport width.

### Step 5: Verify Viewport, Zoom, and Text-Stress Resilience
  - Test at 320px width, 200% browser zoom, and with 3x longer localized strings to confirm zero overlap or horizontal scrollbars.
  - Inspect Grid/Flex overlays in Chrome DevTools Layout panel to verify track sizing.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Intrinsic Safe Minimum Formula: `minmax(min(100%, 280px), 1fr)` prevents horizontal overflow when viewport width drops below 280px.
- Fluid Clamp Formula: `clamp(minRem, preferredVw + baseRem, maxRem)` scales typography and padding smoothly without breakpoint jumps.
- Flex/Grid Overflow Rule: any flex or grid child with `overflow: hidden` or `text-overflow: ellipsis` requires `min-width: 0`.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Applying `container-type: size` instead of `inline-size`, causing container height to collapse to 0px.
- [!] Using `100vw` on full-bleed sections on Windows, triggering a horizontal scrollbar due to the vertical scrollbar width.
- [!] Overusing `position: absolute` for layout alignment instead of Grid area overlapping (`grid-area: 1 / 1`).

### Verification Checklist
- [ ] Clean CSS/Tailwind layout implementation using Grid, Flexbox, Subgrid, and Container Queries.
- [ ] Overflow-safe `minmax(0, 1fr)` and `min-width: 0` guards on text/media tracks.
- [ ] Logical CSS properties for directional adaptability.
- [ ] Verified zero horizontal scroll across 320px-1440px and 200% zoom.
