#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="008"
SKILL_SLUG="web-css-grid-flexbox-layouts"
REPO_URL="https://github.com/vbc-official/web-css-grid-flexbox-layouts.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Layout Wireframe or Spec" "Target visual structure across mobile, tablet, and desktop viewports, including sticky/scrollable regions."
  printf '  - %s: %s\n' "Content Variability" "Minimum/maximum text lengths, dynamic item counts, and truncation or wrapping rules."
  printf '  - %s: %s\n' "Browser Support Matrix" "Target browser baseline (e.g., Baseline 2023+ for `subgrid` and `@container`) and fallback expectations."
  printf '  - %s: %s\n' "Styling System" "Plain CSS, CSS Modules, Tailwind CSS, or CSS-in-JS."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Clean CSS/Tailwind layout implementation using Grid, Flexbox, Subgrid, and Container Queries."
  printf '%s\n' "2. [ ] Overflow-safe `minmax(0, 1fr)` and `min-width: 0` guards on text/media tracks."
  printf '%s\n' "3. [ ] Logical CSS properties for directional adaptability."
  printf '%s\n' "4. [ ] Verified zero horizontal scroll across 320px-1440px and 200% zoom."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
