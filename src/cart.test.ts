import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, itemCount, applyPercentageDiscount } from "./cart.ts";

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

test("applyPercentageDiscount applies a normal discount", () => {
  assert.equal(applyPercentageDiscount(1000, 10), 900);
});

test("applyPercentageDiscount clamps out-of-range percentages", () => {
  assert.equal(applyPercentageDiscount(1000, 150), 0);
  assert.equal(applyPercentageDiscount(1000, -20), 1000);
});
