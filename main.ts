// JSON Cleanup Sprint — first record per id wins, ascending numeric id.
// Node stdlib only. One pass with a Map: whole records are kept, so
// every field survives and a later duplicate is dropped whatever it
// carries. Ids are compared directly, never as strings and never by
// subtraction, so negative and large safe-integer ids order correctly.
// Output is exactly the JSON array on stdout, nothing else.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
