import test from "node:test";
import assert from "node:assert/strict";
import { csvCell } from "../src/lib/csv.ts";

test("CSV cells preserve commas and escape quotes", () => {
  assert.equal(csvCell('a,"b"'), '"a,""b"""');
});
test("CSV exports neutralize formula prefixes in submitted fields", () => {
  for (const value of ["=1+1", "+cmd", "-1+2", "@SUM(A1)", "  =1+1", "\tvalue"]) assert.equal(csvCell(value), `"'${value}"`);
  assert.equal(csvCell("hello@example.com"), '"hello@example.com"');
});
