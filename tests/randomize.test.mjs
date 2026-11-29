import { test } from "node:test";
import assert from "node:assert/strict";
import { randomize } from "../public/randomize.js";

test("randomize shuffles a copy without changing the source", () => {
  const items = ["a", "b", "c", "d"];
  const result = randomize(items, () => 0);

  assert.deepEqual(result, ["b", "c", "d", "a"]);
  assert.deepEqual(items, ["a", "b", "c", "d"]);
});

test("randomize handles an empty list", () => {
  assert.deepEqual(randomize([]), []);
});
