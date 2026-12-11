const test = require("node:test");
const assert = require("node:assert");
const { calculateTotal } = require("../src/app");

test("calculates the total price correctly", () => {
  assert.strictEqual(calculateTotal(100, 3), 300);
});

test("returns zero when quantity is zero", () => {
  assert.strictEqual(calculateTotal(100, 0), 0);
});
