# Modern CSS Grid, Flexbox, Subgrid, and Container Queries (Bố cục CSS Grid, Flexbox, Subgrid và Container Queries Hiện đại)

> **Category / Danh mục:** Frontend & Web Engineering | **Repository:** `vbc-official/web-css-grid-flexbox-layouts` | **License:** MIT

- **EN:** Constructs resilient, intrinsic responsive layouts using CSS Grid, Flexbox, Subgrid, Container Queries, and fluid `clamp()` sizing without brittle media-query guesswork.
- **VI:** **Bố cục CSS Grid, Flexbox, Subgrid và Container Queries Hiện đại** - Thiết kế bố cục responsive linh hoạt bằng CSS Grid, Flexbox, Subgrid, Container Queries và kích thước động clamp() mà không phụ thuộc vào media-query rời rạc.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Modern CSS Grid, Flexbox, Subgrid, and Container Queries** (**Bố cục CSS Grid, Flexbox, Subgrid và Container Queries Hiện đại**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Building responsive card grids, dashboards, holy-grail app shells, or asymmetric editorial layouts.
- Aligning nested card headers, bodies, and footers across sibling grid items using CSS Subgrid.
- Making reusable widgets adapt to their parent container width (sidebar vs. main canvas) via `@container` queries.
- Replacing legacy float, table-display, or JS-measured layout hacks with modern CSS.

**Sample Prompts (EN / VI):**
- *"Use `web-css-grid-flexbox-layouts` to execute Modern CSS Grid, Flexbox, Subgrid, and Container Queries for my current project."*
- *"Áp dụng skill `web-css-grid-flexbox-layouts` (Bố cục CSS Grid, Flexbox, Subgrid và Container Queries Hiện đại) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Modern CSS Grid, Flexbox, Subgrid, and Container Queries."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Use Flexbox for 1D content-driven distribution (toolbars, navbars, tag lists) and CSS Grid for 2D track-aligned layouts.
- Prefer intrinsic sizing (`minmax()`, `auto-fit`, `clamp()`, `fr`) over hardcoded pixel widths and excessive breakpoints.
- Use `@container` queries for component-level responsiveness and `@media` queries only for page-level shell shifts.
- Always pair `1fr` or flexible Grid/Flex children with `min-width: 0` (or `minmax(0, 1fr)`) to prevent long words or code blocks from blowing out tracks.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Layout Wireframe or Spec** | Target visual structure across mobile, tablet, and desktop viewports, including sticky/scrollable regions. |
| **Content Variability** | Minimum/maximum text lengths, dynamic item counts, and truncation or wrapping rules. |
| **Browser Support Matrix** | Target browser baseline (e.g., Baseline 2023+ for `subgrid` and `@container`) and fallback expectations. |
| **Styling System** | Plain CSS, CSS Modules, Tailwind CSS, or CSS-in-JS. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Layout Wireframe or Spec": "<Target visual structure across mobile, tablet, a>",
  "Content Variability": "<Minimum/maximum text lengths, dynamic item count>",
  "Browser Support Matrix": "<Target browser baseline (e.g., Baseline 2023+ fo>",
  "Styling System": "<Plain CSS, CSS Modules, Tailwind CSS, or CSS-in->"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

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

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Intrinsic Safe Minimum Formula: `minmax(min(100%, 280px), 1fr)` prevents horizontal overflow when viewport width drops below 280px.
- Fluid Clamp Formula: `clamp(minRem, preferredVw + baseRem, maxRem)` scales typography and padding smoothly without breakpoint jumps.
- Flex/Grid Overflow Rule: any flex or grid child with `overflow: hidden` or `text-overflow: ellipsis` requires `min-width: 0`.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Applying `container-type: size` instead of `inline-size`, causing container height to collapse to 0px.
- [!] Using `100vw` on full-bleed sections on Windows, triggering a horizontal scrollbar due to the vertical scrollbar width.
- [!] Overusing `position: absolute` for layout alignment instead of Grid area overlapping (`grid-area: 1 / 1`).

### Verification Checklist
- [ ] Clean CSS/Tailwind layout implementation using Grid, Flexbox, Subgrid, and Container Queries.
- [ ] Overflow-safe `minmax(0, 1fr)` and `min-width: 0` guards on text/media tracks.
- [ ] Logical CSS properties for directional adaptability.
- [ ] Verified zero horizontal scroll across 320px-1440px and 200% zoom.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/web-css-grid-flexbox-layouts.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\web-css-grid-flexbox-layouts` (Windows) or `~/.gemini/config/plugins/web-css-grid-flexbox-layouts` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/web-css-grid-flexbox-layouts/` into `.agents/skills/web-css-grid-flexbox-layouts` or `.claude/skills/web-css-grid-flexbox-layouts`.

### Repository Layout / Cấu trúc tệp
```text
web-css-grid-flexbox-layouts/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/web-css-grid-flexbox-layouts/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
