# Visual QA handoff — 2026-12-13

## Scope
Small, isolated accessibility improvement. Preserve Reputix's black / electric-blue identity and existing control layout.

## Finding
The Reputix AI floating action button uses the decorative `reputixAiPulse` animation. The main stylesheet did not contain a matching `prefers-reduced-motion: reduce` override for this control. The page also contains inline styling for the same control, so the override is intentionally declared with `!important` in the linked stylesheet.

## Change
- `styles.css`: under `@media (prefers-reduced-motion: reduce)`, disable animation and transition on `.reputix-ai-fab`.
- The control remains visible, readable, focusable and clickable. No color, spacing, content, navigation, or business behavior changes.

## Validation
- Source-level review confirms the selector targets only the Reputix AI floating action.
- Existing Browser QA in PR #51 passed on 2026-12-11 (workflow runs #615 and #616); those runs predate this change and are not evidence that this new commit passed.
- This PR's own CI must run before approval.
- Physical Android/iPhone verification remains outstanding. Check with OS Reduce Motion enabled and disabled at 320, 360, 390 and 430 CSS px; also inspect desktop 1365 px and keyboard focus.

## Handoff
- Programming: verify cascade against the inline AI styles and run browser smoke tests.
- Design: inspect visual balance after the pulse is removed; do not replace it with another continuous effect.
- Marketing: no copy or campaign changes are included; keep AI capability claims aligned with shipped behavior.

## Safety
No merge, deployment, production edit, publishing, spend, Supabase, Stripe, DNS, data, credential or secret changes.
