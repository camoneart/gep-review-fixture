import { test } from "node:test";
import assert from "node:assert/strict";
import { calcSubtotal, itemCount } from "./cart.ts";

const items = [
  { name: "Book", unitPrice: 1200, quantity: 2 },
  { name: "Pen", unitPrice: 150, quantity: 3 },
];

test("calcSubtotal sums unitPrice * quantity", () => {
  assert.equal(calcSubtotal(items), 2850);
});

test("itemCount sums quantities", () => {
  assert.equal(itemCount(items), 5);
});
