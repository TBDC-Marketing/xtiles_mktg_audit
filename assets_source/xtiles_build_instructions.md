
# xTiles Interactive Marketing Audit — Build Instructions for the Coding Agent

This document tells you exactly how to turn the attached xTiles audit into an interactive React-based single-page report. Use `app.jsx` as the canonical implementation and **do not spend tokens re-deriving copy, data, or layout decisions from the source docs unless you are explicitly updating missing benchmark inputs**.

## Source inputs

The implementation is based on:
- the interactive report formatting brief, which defines the editorial-dark dashboard aesthetic, section structure, interaction model, responsive behavior, print behavior, and recommended component architecture
- the xTiles audit, which defines the company-specific scorecard, findings, executive summary, and recommended actions

## What is already done in `app.jsx`

`app.jsx` already contains:

1. A full single-file React app structure for the report.
2. The transformed xTiles content in founder-facing language.
3. The seven required sections:
   - title / score reveal
   - radar / score overview
   - executive summary
   - detailed findings
   - cohort benchmarking scaffold
   - action plan
   - footer / next steps
4. A custom SVG radar chart.
5. Mobile fallback behavior for the radar section.
6. Expand / collapse behavior for the deep-dive accordion.
7. Copy-to-clipboard action plan behavior.
8. A persistent floating section nav and persistent mini-radar.
9. Reduced-motion handling.
10. Print / PDF styling through `window.print()` and `@media print`.

## Critical rule

Treat `app.jsx` as the **source of truth** for implementation.

That means:

- use the content already embedded in the `AUDIT_DATA` object
- keep the current section order and component structure
- preserve interaction behaviors already written
- do not rewrite the copy just to “improve” it unless there is a factual error
- do not redesign the information architecture

The point of this handoff is to minimize token waste. The code file already encodes the decisions.

---

## Important data-completeness note

The attached xTiles audit provides:
- the eight category scores
- the total score
- detailed findings and recommendations
- executive summary direction
- action plan material

The attached xTiles audit does **not** provide:
- anonymized cohort category averages
- cohort rank
- program average
- cluster assignment
- peer score distribution

Because of that, `app.jsx` intentionally includes a **benchmarking scaffold**, not fabricated peer data.

### Do not invent benchmark numbers

Until the official cohort overview / benchmark sheet is provided:

- leave `AUDIT_DATA.benchmarking.ready = false`
- keep the benchmarking section in its scaffold / pending-data state
- do not synthesize fake peer scores or fake category averages

Once the official benchmark source exists, only then should you populate:

```js
benchmarking: {
  ready: true,
  cohortSize: 11,
  cohortAverageTotal: ...,
  programAverageTotal: ...,
  rank: ...,
  programRank: ...,
  categoryAverages: {
    websitePositioning: ...,
    trustSocialProof: ...,
    canadianReadiness: ...,
    linkedinPresence: ...,
    contentThoughtLeadership: ...,
    aiSearchVisibility: ...,
    conversionInfrastructure: ...,
    competitiveDifferentiation: ...,
  },
  peers: [
    // anonymized peer objects
  ],
  cluster: {
    name: "...",
    description: "..."
  }
}
```

If you later receive that data, update the data object only. Do not re-architect the section.

---

## Implementation priorities

### 1. Keep the app single-file unless the runtime demands splitting
The current artifact is intentionally single-file to reduce orchestration overhead and preserve portability.

Only split into additional files if the target build system strictly requires it. If you split it:
- preserve the current component names
- keep `AUDIT_DATA` as a single importable module
- do not move content into scattered files unless necessary

### 2. Preserve the visual system from the brief
The report should remain:
- dark
- editorial
- high-trust
- information-dense without clutter

The current implementation already uses the specified palette family and component tone. Any polish pass should stay inside that design language.

### 3. Preserve the seven-section narrative arc
The app should feel like a guided briefing, not a dashboard with random widgets. The section order in `app.jsx` is intentional and should remain unchanged.

### 4. Preserve founder-facing copy
The raw audit was more internal / analytical. `app.jsx` already rewrites the material in a founder-facing voice. Avoid reverting it to internal audit language.

### 5. Keep the radar custom
Do not replace the radar with a library unless there is a hard technical blocker. The custom SVG is there because the formatting brief explicitly wanted a controlled, high-style radar treatment.

### 6. Keep the mobile radar fallback as a vertical score list
On mobile, the brief explicitly prefers a vertical score list over a tiny unreadable radar. The current implementation already supports that.

### 7. Keep the accordion defaults
The two weakest categories should remain expanded first. That is part of the intended storytelling hierarchy.

### 8. Keep reduced-motion and print behavior
These are not optional polish items. They are part of the deliverable quality bar.

---

## Data model you should work from

Everything should be rendered from the `AUDIT_DATA` object in `app.jsx`.

At minimum, keep these top-level keys:

```js
company
total
maxTotal
scores
executiveSummary
detailedFindings
quickWins
benchmarking
```

### Category key contract

Use these exact category keys throughout the app:

```js
websitePositioning
trustSocialProof
canadianReadiness
linkedinPresence
contentThoughtLeadership
aiSearchVisibility
conversionInfrastructure
competitiveDifferentiation
```

Do not rename them unless you are updating every dependent reference.

---

## Section-by-section expectations

## Section 1 — Title card
Keep:
- company name
- program badge
- country / flag
- website
- animated total score
- one-sentence verdict
- full-width gradient progress bar

This section should remain visually dominant and emotionally “open” the report.

## Section 2 — Radar
Keep:
- custom SVG radar
- legend list
- clickable category selection that routes into the deep-dive section
- benchmark toggle behavior
- mobile fallback score list

If cohort data remains unavailable, the section should gracefully indicate that averages are pending rather than failing or showing fake deltas.

## Section 3 — Executive summary
Keep the three-card structure:
- top strength
- critical gap
- quick win

These are the highest-shareability cards in the whole report.

## Section 4 — Deep dive
Keep:
- sort control
- expand / collapse all
- default expansion of the two weakest categories
- score context strip
- observations block
- highlighted recommendation block
- impact tags

This section is the analytical core of the report.

## Section 5 — Benchmarking
Until benchmark data is available:
- keep the section present
- keep it premium-looking
- keep it honest
- do not hide it entirely

The scaffold communicates that the app is structurally complete and waiting on a missing dataset, not unfinished.

## Section 6 — Action plan
Keep:
- prioritized action sequence
- effort tags
- impact tags
- copy-to-clipboard button
- mini radar inset

This section should feel operational and immediately usable.

## Section 7 — Footer
Keep:
- TBDC framing
- 1:1 session CTA
- Horizon-specific note for xTiles
- methodology note
- print / PDF trigger

---

## Styling guidance

The current implementation uses embedded CSS for portability. That is acceptable and intentional.

### You may refactor styling if needed, but only under these conditions:
- no visual regression
- no interaction regression
- no information architecture changes

If your runtime prefers Tailwind:
- port the current styles into Tailwind utilities or extracted tokens
- preserve spacing, density, and hierarchy
- do not simplify the design into generic cards and charts

---

## Accessibility and interaction rules

Do not remove:
- keyboard-click support on radar axes
- visible hover / active states
- reduced-motion support
- printable layout
- sticky / fixed navigation aids on larger screens

If you improve accessibility, good. Just do not break the current interaction model.

---

## Recommended agent workflow

1. Open `app.jsx`.
2. Use it as the implementation baseline.
3. Only adjust environment-specific issues:
   - import paths
   - root render method
   - font loading
   - framework wrapper details
4. Validate:
   - desktop layout
   - tablet layout
   - mobile layout
   - print view
   - copy button
   - section navigation
5. If official benchmark data arrives, update only `AUDIT_DATA.benchmarking` first.

---

## QA checklist

Before considering the build complete, verify:

- the total score shows `20 / 40`
- all eight audit categories appear
- the weakest categories open by default
- clicking the radar or legend routes the user toward the deep dive
- the action plan copies clean plain text to clipboard
- mobile shows the score-list fallback instead of the full radar
- print expands the content cleanly
- the benchmarking section does not show fabricated peer metrics

---

## Final instruction

Again: **use `app.jsx` as the canonical source**.

This markdown file exists to prevent overthinking and unnecessary token burn. The code file already contains the actual transformed content and the intended interaction model. Your job is to implement and preserve it faithfully, not to rediscover the brief from scratch.
