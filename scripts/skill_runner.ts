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

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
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
