---
name: pmg-beta-program-feedback-triage
description: >-
  Use when: Validating a new feature or product workflow with 10 to 50 real customers before General Availability. Designs and operates structured private beta programs with clear participant selection, engagement milestones, fast feedback-triage SLAs, and objective GA graduation gates. Produces: Beta charter with learning goals, wave schedule, and quantitative GA exit gates. | Kích hoạt khi cần: Vận hành chương trình Private Beta và phân loại phản hồi người dùng sớm - Thiết kế và vận hành chương trình Private Beta bài bản với tiêu chí chọn người tham gia rõ ràng, cột mốc tương tác, SLA phân loại phản hồi nhanh và điều kiện tốt nghiệp lên bản GA..
---

# Running Structured Private Betas and Triaging Early Adopter Feedback (Vận hành chương trình Private Beta và phân loại phản hồi người dùng sớm)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-beta-program-feedback-triage`
> **VI Summary:** Thiết kế và vận hành chương trình Private Beta bài bản với tiêu chí chọn người tham gia rõ ràng, cột mốc tương tác, SLA phân loại phản hồi nhanh và điều kiện tốt nghiệp lên bản GA.

## 1. When to Use / Khi nào kích hoạt
- Validating a new feature or product workflow with 10 to 50 real customers before General Availability.
- Preventing chaotic 'invite everyone' betas where users sign up, never try the feature, and give zero feedback.
- Establishing a rapid triage loop between beta testers, product, and engineering during pre-GA hardening.
- Deciding objectively whether a beta is ready for GA or needs another iteration.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Recruit testers who actively experience the problem today and commit to using the feature within 7 days.
- Pair high-touch qualitative check-ins with quantitative usage telemetry so silent drop-offs are caught.
- Triage beta feedback within 48 hours and close the loop with testers when their bug or suggestion ships.
- Define quantitative GA graduation gates upfront so launches are not rushed by calendar pressure.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Beta Feature & Learning Objectives** | What is being tested and the top 3 product/technical questions the beta must answer. |
| **Target Cohort Size & Criteria** | Ideal tester profile (plan tier, usage volume, willingness to tolerate rough edges). |
| **Beta Duration & Support Channel** | Length of beta window (typically 2 to 6 weeks) and feedback channels (Slack, in-app widget, weekly calls). |
| **GA Graduation Criteria** | Minimum usage, reliability, and satisfaction thresholds required to exit beta. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Define Beta Scope and GA Exit Gates
  - Lock 3 to 5 objective GA exit criteria: e.g., >= 60% weekly active usage among enrolled testers, < 1% error rate, zero Sev-1/Sev-2 bugs, NPS/CSAT >= 4/5.
  - Set clear expectations on known limitations, data-retention guarantees, and beta pricing.

### Step 2: Recruit and Onboard Committed Testers
  - Select 10 to 30 high-intent accounts via a short intake form confirming current workflow pain and a named champion.
  - Onboard in small waves (e.g., 5 -> 15 -> 30) so early catastrophic bugs only affect the first wave.

### Step 3: Instrument Usage and Feedback Channels
  - Ensure feature-level telemetry tracks activation, repeat usage, and error events per beta account.
  - Provide a frictionless in-app feedback button plus a shared Slack/email channel with a 24-hour acknowledgment SLA.

### Step 4: Run Rapid 48-Hour Feedback Triage
  - Categorize every incoming note into: Blocker Bug (fix immediately), UX Friction (polish pre-GA), Feature Request (post-GA backlog), or Misunderstanding (improve docs/copy).
  - Send weekly 'You Asked, We Fixed' updates to keep beta testers engaged.

### Step 5: Evaluate Exit Gates and Graduate or Extend
  - Score the beta against every GA exit gate at the end of the window.
  - Either greenlight GA rollout, extend beta for 2 weeks to fix specific gaps, or sunset the experiment.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Wave Onboarding Rule: Never onboard 100% of beta participants on Day 1; start with Wave 1 (20%) to catch setup blockers.
- 48-Hour Triage SLA: Every beta bug or friction report must be triaged and tagged within 2 business days.
- Silent-Drop Check: If a beta tester has zero activity 7 days after activation, reach out 1-on-1 to diagnose why.
- Gate Integrity: Do not waive a failed GA reliability gate without explicit VP Eng + PM sign-off.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Inviting 200 users who never log in, creating a false sense of scale with zero real feedback.
- [!] Treating beta as a free QA department while ignoring UX confusion and onboarding friction.
- [!] Failing to respond to tester reports, causing early champions to disengage.
- [!] Letting 'Perpetual Beta' drag on for 9 months with no clear graduation criteria.

### Verification Checklist
- [ ] Beta charter with learning goals, wave schedule, and quantitative GA exit gates.
- [ ] Tester recruitment criteria, intake form, and onboarding welcome kit.
- [ ] 48-hour feedback triage board (Blocker Bug / UX Friction / Post-GA / Docs).
- [ ] End-of-beta GA Readiness Scorecard with Go / Extend / Kill recommendation.
