import { describe, expect, it } from "vitest";
import { getShopifyCheckoutUrl } from "./shopify-checkout";

describe("getShopifyCheckoutUrl", () => {
  it("returns Shopify's cart API checkout URL unchanged, including its cart key", () => {
    const checkoutUrl =
      "https://www.houseofairaa.in/cart/c/example-cart?key=example-key&_s=tracking-token";

    expect(getShopifyCheckoutUrl(checkoutUrl)).toBe(checkoutUrl);
  });

  it("does not route through a local cart or checkout path", () => {
    expect(getShopifyCheckoutUrl("/cart/c/example-cart?key=example-key")).toBeNull();
    expect(getShopifyCheckoutUrl("/checkout")).toBeNull();
  });

  it("rejects missing, insecure and non-web checkout destinations", () => {
    expect(getShopifyCheckoutUrl(null)).toBeNull();
    expect(getShopifyCheckoutUrl("")).toBeNull();
    expect(getShopifyCheckoutUrl("http://example.myshopify.com/cart/c/example")).toBeNull();
    expect(getShopifyCheckoutUrl("javascript:alert(1)")).toBeNull();
  });
});
