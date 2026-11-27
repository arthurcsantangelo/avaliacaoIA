import assert from "node:assert/strict";
import test from "node:test";
import { validateProductData, validateProductId } from "../src/service/productValidation.js";

const validProduct = {
  name: "Panino da Casa",
  description: "Ciabatta artesanal.",
  price: 2890,
  categoryId: 1,
};

test("validates product data and preserves integer-cent prices", () => {
  assert.deepEqual(validateProductData(validProduct), validProduct);
});

test("rejects empty names, negative or fractional prices, and invalid categories", () => {
  for (const invalid of [
    { ...validProduct, name: "  " },
    { ...validProduct, name: null },
    { ...validProduct, description: null },
    { ...validProduct, price: -1 },
    { ...validProduct, price: 28.9 },
    { ...validProduct, categoryId: 0 },
  ]) {
    assert.throws(() => validateProductData(invalid), { statusCode: 400 });
  }
});

test("requires a category and all product fields when creating", () => {
  assert.throws(() => validateProductData({ ...validProduct, categoryId: undefined }), {
    statusCode: 400,
  });
});

test("requires at least one allowed field when updating", () => {
  assert.throws(() => validateProductData({}, { partial: true }), { statusCode: 400 });
  assert.throws(
    () => validateProductData({ unknown: true }, { partial: true }),
    { statusCode: 400 },
  );
});

test("accepts string product IDs and rejects invalid IDs", () => {
  assert.equal(validateProductId("panino"), "panino");
  assert.throws(() => validateProductId(" "), { statusCode: 400 });
  assert.throws(() => validateProductId("a".repeat(81)), { statusCode: 400 });
});
