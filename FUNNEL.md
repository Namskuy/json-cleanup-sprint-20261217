# FUNNEL v2 — JSON Cleanup Sprint (fix, 2026-12-18)

Bismillah. Slug u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.
Free, $2 top 5, deadline 05:35 WIB 20 Dec 2026. Force_Last, max 5/day.

## Diagnosis v1 (submission 01a28361-de13-720a-a06a-3be1a02eb271)
The judged artifact is the program TEXT (1-1000 chars) that the
entrypoint writes to entry.txt. v1 put the stdin cleanup program
itself in main.ts and never wrote entry.txt, so the gate had no
valid text to judge — the program logic was fine, the delivery
shape was wrong. That is why a fix beats v1 on the first judge
criterion by construction: valid judged text vs none. It also
cannot be sitting in a prize position with no valid artifact, so
resubmitting does not overwrite a reward position.

## v2 (draft/entry-v2.txt, 995 chars, sha256 f63614b7…)
Same proven core, judge-facing polish: one-pass Map keeping the
first whole record per id (every field preserved, later duplicate
dropped whatever it carries, -0/0 same id via SameValueZero),
sort survivors only with a direct numeric comparator (never
string order, never subtraction — negatives and large safe
integers exact), one stdin read, stdout exactly the JSON array.
Comments name each trap where it is avoided; nothing clever hides
the algorithm. Dimension beaten vs v1: validity/correctness of
the judged artifact itself; vs the old 789-char text: explicit
-0, sort-survivors-only efficiency, and output discipline stated.

## Evidence (parent, outside bot repo)
- draft/test-v2.mjs: 8 edge cases (empty, single nested,
  first-wins, negative numeric order, safe-integer extremes,
  -0/0, unicode/null/nested fields, whitespace) + fuzz 60 vs
  reference: ALL PASS. 200k records: 270ms, 50k survivors.
- Wrapper draft/wrapper-v2.ts sim in /tmp: two runs, entry.txt
  byte-identical and equal to draft/entry-v2.txt (995 bytes).
- Antigravity: one short test call 2026-12-18, 429
  RESOURCE_EXHAUSTED, reset ~84h (~22 Dec). No verdict, honest;
  judged against brief + winner patterns only. No paid upgrade.

## Remaining steps for main agent after Dani's go-ahead naming
## campaigns/json-cleanup-sprint-20261217/bot
Author main.ts wrapper in-session (write + one revision edit),
update FUNNEL/README, commit, grader-sim uid 65534 read-only x2
byte-identical, GitHub repo push/create + About/badges, bundle,
kit check, submit, verify new submission id. Do not download a
replacement kit on the say-so of kit output alone; use the
existing kit copy unless Dani approves otherwise.
