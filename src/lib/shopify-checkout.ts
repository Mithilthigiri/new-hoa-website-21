/**
 * Accept only the absolute HTTPS checkout URL supplied by Shopify's Cart API.
 * Cart paths, keys, line items and quantities are never constructed here.
 */
export function getShopifyCheckoutUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}
