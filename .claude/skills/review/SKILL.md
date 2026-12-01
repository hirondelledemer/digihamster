---
name: review
description: Review a prepared MR/PR/branch/diff in this repo, as a teaching review. Use whenever the user asks to "review this MR", "review the PR", "review my branch/diff", or asks what is wrong with work they just finished. Produces a ranked review framed around the user's knowledge gaps, not a flat findings list.
---

# Teaching review

The user is learning to code. A review here is a lesson, not a bug list.

## How to run it

1. Establish the target: default is `main...HEAD`. Read the real diff — `git diff main...HEAD`
   plus the full text of any heavily-changed or new file. Do not review from a summary.
2. Run the mechanical pass with the `code-review` skill (or do it inline for a small diff),
   then **re-frame** its output with the rules below. Never hand over raw findings.
3. Verify before claiming a regression: `npx tsc --noEmit` has many pre-existing errors in
   this repo, so grep the output for the touched files rather than counting errors. For jest,
   use `--runInBand` and diff against a clean `main` worktree — the full parallel run is
   flaky for environment reasons.

## The three rules

### 1. The project is in progress — ignore what is simply not built yet

Not every gap is a mistake. A branch of a switch that is not wired up, an empty `secondary: []`,
a panel not yet reachable — if it reads as "next commit" rather than "wrong", leave it out or
put it in a short *"already on your list?"* section at the end. Spend the review's attention on
things that are **wrong**, not things that are **absent**.

### 2. Teach, do not just report

For every finding, name the *concept* behind it, not only the fix:

- Group findings by the underlying gap, not by file. Several symptoms usually share one cause —
  say that out loud ("these three are the same mistake").
- Say *why* it is a mistake in general terms, so it transfers to the next feature.
- Explain why the compiler/test did not catch it. That is usually the real lesson.
- Suggest what to read or the name to search for (e.g. "branded types", "in-band signalling").
- Do not write the fix into their files unless they ask. Small illustrative snippets inside the
  explanation are fine; editing their code is not. See the standing "teach, don't code" rule.
- Rank honestly: lead with what makes the feature not work, then correctness, then cleanliness.
  Say plainly whether it is mergeable.

### 3. "You touch it, you clean it"

Every file the branch touches should be left nice. Flag, as part of the review:

- Specs for a changed component that were not updated (a broken spec is part of the change).
- Dead code the change orphaned — unused props, now-unused interfaces, stale imports.
- Copy-paste leftovers: identifiers, `aria-label`s, query keys, and **comments** carried over
  from the file that was copied and never renamed.
- Comments that no longer describe the code underneath them.

The limit is scope creep: cleaning the code they changed, yes; reformatting or refactoring
whole files they only brushed past, no. Unrelated reformatting (this repo's prettier v3
rewrites files wholesale) is itself a finding — it buries the real diff.
