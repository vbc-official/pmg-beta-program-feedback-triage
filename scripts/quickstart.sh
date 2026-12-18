#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="267"
SKILL_SLUG="pmg-beta-program-feedback-triage"
REPO_URL="https://github.com/vbc-official/pmg-beta-program-feedback-triage.git"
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
  printf '  - %s: %s\n' "Beta Feature & Learning Objectives" "What is being tested and the top 3 product/technical questions the beta must answer."
  printf '  - %s: %s\n' "Target Cohort Size & Criteria" "Ideal tester profile (plan tier, usage volume, willingness to tolerate rough edges)."
  printf '  - %s: %s\n' "Beta Duration & Support Channel" "Length of beta window (typically 2 to 6 weeks) and feedback channels (Slack, in-app widget, weekly calls)."
  printf '  - %s: %s\n' "GA Graduation Criteria" "Minimum usage, reliability, and satisfaction thresholds required to exit beta."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Beta charter with learning goals, wave schedule, and quantitative GA exit gates."
  printf '%s\n' "2. [ ] Tester recruitment criteria, intake form, and onboarding welcome kit."
  printf '%s\n' "3. [ ] 48-hour feedback triage board (Blocker Bug / UX Friction / Post-GA / Docs)."
  printf '%s\n' "4. [ ] End-of-beta GA Readiness Scorecard with Go / Extend / Kill recommendation."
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
