#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
