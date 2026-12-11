/** Live Shopify facts for one variant, as returned by the `nodes(ids:)` query. */
export type LiveVariant = {
  id: string;
  availableForSale?: boolean | null;
  price?: { amount: string; currencyCode: string } | null;
};

export const GET_VARIANT_PRICES = `#graphql
  query VariantPrices($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        availableForSale
        price { amount currencyCode }
      }
    }
  }
`;

type PricedItem = { id: string; price: number; currency: string; unavailable?: boolean };

/**
 * Replace each saved bag line's price with Shopify's current variant price.
 * Lines whose variant no longer exists or cannot be bought are marked
 * unavailable (kept so the shopper can remove them); everything else on the
 * line — quantity, size, image — is left untouched.
 */
export function applyLiveVariantPrices<T extends PricedItem>(
  items: T[],
  variants: ReadonlyArray<LiveVariant | null | undefined>,
): T[] {
  const byId = new Map<string, LiveVariant>();
  for (const v of variants) if (v && typeof v.id === "string") byId.set(v.id, v);

  return items.map((item) => {
    const live = byId.get(item.id);
    const amount = live?.price ? Math.round(parseFloat(live.price.amount)) : NaN;
    const { unavailable: _old, ...rest } = item;
    if (!live || !Number.isFinite(amount) || live.availableForSale === false) {
      return { ...rest, unavailable: true } as T;
    }
    return { ...rest, price: amount, currency: live.price?.currencyCode ?? item.currency } as T;
  });
}

/** Bag subtotal from refreshed prices; unavailable lines are not counted. */
export function cartSubtotal(items: ReadonlyArray<PricedItem & { quantity: number }>): number {
  return items.reduce((sum, it) => (it.unavailable ? sum : sum + it.price * it.quantity), 0);
}
