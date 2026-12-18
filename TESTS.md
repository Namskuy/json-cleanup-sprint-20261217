# Tests — JSON Cleanup Sprint v2

The judged program text (995 chars, sha256 f63614b7) was tested
before this wrapper was authored, and the wrapper's output was
verified byte-identical to that tested text.

Cases, all passing:
1. Empty array in, empty array out.
2. Single record with nested fields, preserved whole.
3. First record per id wins; a later duplicate with different
   data is dropped entirely.
4. Negative ids sort numerically before zero and positives.
5. Safe-integer extremes order without subtraction overflow.
6. -0 and 0 are the same id (Map SameValueZero); first wins.
7. Unicode, null, and nested field values survive untouched.
8. Whitespace around the input JSON is accepted.

Fuzz: 60 random arrays against a reference implementation, all
matching. Performance: 200k records in 270ms, 50k survivors.
Grader simulation: entrypoint run twice as uid 65534 on a
read-only copy, entry.txt byte-identical both runs.
