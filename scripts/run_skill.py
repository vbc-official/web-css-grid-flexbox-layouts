#!/usr/bin/env python3
"""Python runner and input validator for web-css-grid-flexbox-layouts."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
