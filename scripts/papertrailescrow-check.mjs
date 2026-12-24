import { papertrailescrowGuard } from "../src/papertrailescrow.mjs";
import assert from "node:assert/strict";

assert.equal(papertrailescrowGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(papertrailescrowGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("PaperTrailEscrow guard OK");
