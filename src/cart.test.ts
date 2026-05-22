import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, itemCount } from "./cart.ts";

const items = [
  { name: "Book", unitPrice: 1200, quantity: 2 },
  { name: "Pen", unitPrice: 150, quantity: 3 },
];

test("subtotal sums unitPrice * quantity", () => {
  assert.equal(subtotal(items), 2850);
});

test("itemCount sums quantities", () => {
  assert.equal(itemCount(items), 5);
});
