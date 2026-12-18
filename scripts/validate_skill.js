#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "008",
  "slug": "web-css-grid-flexbox-layouts",
  "title": "Modern CSS Grid, Flexbox, Subgrid, and Container Queries",
  "description": "Constructs resilient, intrinsic responsive layouts using CSS Grid, Flexbox, Subgrid, Container Queries, and fluid `clamp()` sizing without brittle media-query guesswork.",
  "category": "Frontend & Web Engineering",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Layout Wireframe or Spec",
      "detail": "Target visual structure across mobile, tablet, and desktop viewports, including sticky/scrollable regions."
    },
    {
      "field": "Content Variability",
      "detail": "Minimum/maximum text lengths, dynamic item counts, and truncation or wrapping rules."
    },
    {
      "field": "Browser Support Matrix",
      "detail": "Target browser baseline (e.g., Baseline 2023+ for `subgrid` and `@container`) and fallback expectations."
    },
    {
      "field": "Styling System",
      "detail": "Plain CSS, CSS Modules, Tailwind CSS, or CSS-in-JS."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Choose 1D vs. 2D Layout Primitives",
      "actions": [
        "Decompose the page into outer 2D Grid regions (header, sidebar, main, aside) and inner 1D Flex rows/columns.",
        "Use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) so layouts support LTR and RTL automatically."
      ]
    },
    {
      "stepTitle": "Implement Intrinsic Grid Tracks and Overflow Guards",
      "actions": [
        "Use `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))` for responsive grids that never overflow narrow screens.",
        "Replace bare `1fr` with `minmax(0, 1fr)` on columns containing text truncation, tables, or `<pre>` blocks."
      ]
    },
    {
      "stepTitle": "Align Nested Card Internals with Subgrid",
      "actions": [
        "Set `grid-template-rows: subgrid` and `grid-row: span N` on card items so titles, descriptions, and action footers align horizontally across rows.",
        "Verify graceful fallback stacking if legacy browsers without Subgrid are in scope."
      ]
    },
    {
      "stepTitle": "Scope Component Adaptation with Container Queries",
      "actions": [
        "Declare `container-type: inline-size` (and optional `container-name`) on wrapper slots.",
        "Author `@container (min-width: ...)` rules so components switch between stacked and horizontal layouts independent of viewport width."
      ]
    },
    {
      "stepTitle": "Verify Viewport, Zoom, and Text-Stress Resilience",
      "actions": [
        "Test at 320px width, 200% browser zoom, and with 3x longer localized strings to confirm zero overlap or horizontal scrollbars.",
        "Inspect Grid/Flex overlays in Chrome DevTools Layout panel to verify track sizing."
      ]
    }
  ],
  "rules": [
    "Intrinsic Safe Minimum Formula: `minmax(min(100%, 280px), 1fr)` prevents horizontal overflow when viewport width drops below 280px.",
    "Fluid Clamp Formula: `clamp(minRem, preferredVw + baseRem, maxRem)` scales typography and padding smoothly without breakpoint jumps.",
    "Flex/Grid Overflow Rule: any flex or grid child with `overflow: hidden` or `text-overflow: ellipsis` requires `min-width: 0`."
  ],
  "pitfalls": [
    "Applying `container-type: size` instead of `inline-size`, causing container height to collapse to 0px.",
    "Using `100vw` on full-bleed sections on Windows, triggering a horizontal scrollbar due to the vertical scrollbar width.",
    "Overusing `position: absolute` for layout alignment instead of Grid area overlapping (`grid-area: 1 / 1`)."
  ],
  "checklist": [
    "Clean CSS/Tailwind layout implementation using Grid, Flexbox, Subgrid, and Container Queries.",
    "Overflow-safe `minmax(0, 1fr)` and `min-width: 0` guards on text/media tracks.",
    "Logical CSS properties for directional adaptability.",
    "Verified zero horizontal scroll across 320px-1440px and 200% zoom."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
