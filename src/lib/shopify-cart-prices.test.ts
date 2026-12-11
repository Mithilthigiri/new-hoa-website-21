import { describe, expect, it } from "vitest";
import { applyLiveVariantPrices, cartSubtotal } from "./shopify-cart-prices";

const item = (id: string, price: number, quantity = 1): { id: string; price: number; quantity: number; currency: string; size: string; image: string; title: string; unavailable?: boolean } => ({
  id, price, quantity, currency: "INR", size: "M", image: "img.jpg", title: "T",
});

describe("bag price refresh", () => {
  it("replaces a saved ₹10 price with Shopify's ₹1,299 and keeps size, quantity and image", () => {
    const [out] = applyLiveVariantPrices([item("v1", 10, 2)], [
      { id: "v1", availableForSale: true, price: { amount: "1299.0", currencyCode: "INR" } },
    ]);
    expect(out).toMatchObject({ price: 1299, quantity: 2, size: "M", image: "img.jpg" });
    expect(out?.unavailable).toBeUndefined();
  });

  it("marks missing or unsellable variants unavailable and leaves them out of the subtotal", () => {
    const out = applyLiveVariantPrices([item("gone", 500), item("sold", 700), item("ok", 100, 3)], [
      null,
      { id: "sold", availableForSale: false, price: { amount: "700", currencyCode: "INR" } },
      { id: "ok", availableForSale: true, price: { amount: "120", currencyCode: "INR" } },
    ]);
    expect(out.map((i) => i.unavailable ?? false)).toEqual([true, true, false]);
    expect(cartSubtotal(out)).toBe(360);
  });

  it("does not add or duplicate lines", () => {
    const out = applyLiveVariantPrices([item("a", 1), item("b", 2)], []);
    expect(out).toHaveLength(2);
  });
});
