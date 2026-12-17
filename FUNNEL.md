# FUNNEL — JSON Cleanup Sprint

Bismillah. Slug u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.
Free, $2 top 5, deadline 05:35 WIB 20 Dec 2026, R1 cutoff 10:55 WIB 18 Dec.
Gate: judged code text 1-1000 chars; stdin JSON array -> stdout array,
first record per id, ascending numeric id, all fields preserved.
Judge: correctness per case first, then efficiency, then clarity.
Antigravity 429 until ~22 Dec — no verdict, recorded honestly.

Entry: one-pass Map keeping first whole record per id, direct numeric
comparator (no string sort, no subtraction — safe for negatives and
safe-integer extremes). Tested in work/: 8 edge cases (empty,
duplicates with different data, negatives, safe-integer extremes,
nested fields, -0) + fuzz 60 vs reference, 0 fails; 200k records
350ms. Twist/dimension: correctness traps (string sort, subtraction
overflow, last-wins) each explicitly avoided in readable code.
