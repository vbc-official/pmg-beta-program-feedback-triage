#!/usr/bin/env python3
"""Python runner and input validator for pmg-beta-program-feedback-triage."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "267",
  "slug": "pmg-beta-program-feedback-triage",
  "title": "Running Structured Private Betas and Triaging Early Adopter Feedback",
  "description": "Designs and operates structured private beta programs with clear participant selection, engagement milestones, fast feedback-triage SLAs, and objective GA graduation gates.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Beta Feature & Learning Objectives",
      "detail": "What is being tested and the top 3 product/technical questions the beta must answer."
    },
    {
      "field": "Target Cohort Size & Criteria",
      "detail": "Ideal tester profile (plan tier, usage volume, willingness to tolerate rough edges)."
    },
    {
      "field": "Beta Duration & Support Channel",
      "detail": "Length of beta window (typically 2 to 6 weeks) and feedback channels (Slack, in-app widget, weekly calls)."
    },
    {
      "field": "GA Graduation Criteria",
      "detail": "Minimum usage, reliability, and satisfaction thresholds required to exit beta."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Beta Scope and GA Exit Gates",
      "actions": [
        "Lock 3 to 5 objective GA exit criteria: e.g., >= 60% weekly active usage among enrolled testers, < 1% error rate, zero Sev-1/Sev-2 bugs, NPS/CSAT >= 4/5.",
        "Set clear expectations on known limitations, data-retention guarantees, and beta pricing."
      ]
    },
    {
      "stepTitle": "Recruit and Onboard Committed Testers",
      "actions": [
        "Select 10 to 30 high-intent accounts via a short intake form confirming current workflow pain and a named champion.",
        "Onboard in small waves (e.g., 5 -> 15 -> 30) so early catastrophic bugs only affect the first wave."
      ]
    },
    {
      "stepTitle": "Instrument Usage and Feedback Channels",
      "actions": [
        "Ensure feature-level telemetry tracks activation, repeat usage, and error events per beta account.",
        "Provide a frictionless in-app feedback button plus a shared Slack/email channel with a 24-hour acknowledgment SLA."
      ]
    },
    {
      "stepTitle": "Run Rapid 48-Hour Feedback Triage",
      "actions": [
        "Categorize every incoming note into: Blocker Bug (fix immediately), UX Friction (polish pre-GA), Feature Request (post-GA backlog), or Misunderstanding (improve docs/copy).",
        "Send weekly 'You Asked, We Fixed' updates to keep beta testers engaged."
      ]
    },
    {
      "stepTitle": "Evaluate Exit Gates and Graduate or Extend",
      "actions": [
        "Score the beta against every GA exit gate at the end of the window.",
        "Either greenlight GA rollout, extend beta for 2 weeks to fix specific gaps, or sunset the experiment."
      ]
    }
  ],
  "rules": [
    "Wave Onboarding Rule: Never onboard 100% of beta participants on Day 1; start with Wave 1 (20%) to catch setup blockers.",
    "48-Hour Triage SLA: Every beta bug or friction report must be triaged and tagged within 2 business days.",
    "Silent-Drop Check: If a beta tester has zero activity 7 days after activation, reach out 1-on-1 to diagnose why.",
    "Gate Integrity: Do not waive a failed GA reliability gate without explicit VP Eng + PM sign-off."
  ],
  "pitfalls": [
    "Inviting 200 users who never log in, creating a false sense of scale with zero real feedback.",
    "Treating beta as a free QA department while ignoring UX confusion and onboarding friction.",
    "Failing to respond to tester reports, causing early champions to disengage.",
    "Letting 'Perpetual Beta' drag on for 9 months with no clear graduation criteria."
  ],
  "checklist": [
    "Beta charter with learning goals, wave schedule, and quantitative GA exit gates.",
    "Tester recruitment criteria, intake form, and onboarding welcome kit.",
    "48-hour feedback triage board (Blocker Bug / UX Friction / Post-GA / Docs).",
    "End-of-beta GA Readiness Scorecard with Go / Extend / Kill recommendation."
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
