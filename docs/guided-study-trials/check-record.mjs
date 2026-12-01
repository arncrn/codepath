// Artifact assertion only: model behavior and rationale semantics need review.
import fs from "node:fs";
import assert from "node:assert/strict";
import { marked } from "marked";

const file = process.argv[2];
assert.ok(file, "Usage: node check-record.mjs <study-record.md>");
const text = fs.readFileSync(file, "utf8");
const section = text.split(/^## Coverage map\s*$/m)[1]?.split(/^## /m)[0];
assert.ok(section, "Missing coverage map");
const table = marked.lexer(section).find((token) => token.type === "table");
assert.ok(table, "Missing coverage table");
const column = table.header.findIndex((cell) =>
  /rationale|reason/i.test(cell.text)
);
assert.ok(column >= 0, "Missing treatment-rationale column after resumption");
assert.ok(table.rows.length > 0, "Empty coverage map");
for (const row of table.rows) {
  assert.ok(
    row[column]?.text.trim().length > 10,
    `Missing rationale text for ${row[0].text}`
  );
}
console.log(
  `PASS: ${table.rows.length} coverage items have saved rationale text: ${file}`
);
