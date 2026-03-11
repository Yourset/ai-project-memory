import assert from "node:assert/strict";
import test from "node:test";

import { getShippingFee, normalizeAddress } from "./checkout.js";

test("domestic orders above threshold get free shipping", () => {
  assert.equal(getShippingFee(120, "CN"), 0);
});

test("domestic orders below threshold keep domestic fee", () => {
  assert.equal(getShippingFee(80, "HK"), 12);
});

test("international orders keep international fee", () => {
  assert.equal(getShippingFee(120, "US"), 35);
});

test("normalizeAddress handles null-like input", () => {
  assert.equal(normalizeAddress(null), "");
  assert.equal(normalizeAddress(" 1   Main St "), "1 Main St");
});
