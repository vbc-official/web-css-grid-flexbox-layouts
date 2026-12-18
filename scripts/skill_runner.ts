import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
