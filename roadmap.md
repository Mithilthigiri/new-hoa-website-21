# SEO review

- [x] Add router-derived sitemap with public Shopify products and supported collections.
- [x] Verify sitemap, exclusions, and pagination; record the completed SEO correction.

# Structured search information

- [x] Add shared business identity and public page JSON-LD, including live product details.
- [x] Validate rendered JSON-LD, product accuracy, and missing-product behavior.

# Link card preview

- [x] Add a non-indexed preview page using shared homepage metadata and footer access.
- [x] Verify platform switching, link copying, and narrow-screen layout.

# Cart drawer quantity and remove

- [x] Make the drawer's quantity stepper and remove actually reach the Shopify cart (line-id map, sequential sync).
- [x] Verify against the live Shopify cart: add, increase, decrease, remove, and a two-outfit basket.

# Footer and homepage contact edits

- [x] Remove the Link Preview entry from the footer Customer Care column.
- [x] Add the support@houseofairaa.in domain email to Customer Care as a mailto link.
- [x] Remove the "Discover Our Story" call-to-action from the homepage brand-story section.
- [x] Verify on the live page: email present and tappable, both removed items gone, no page errors.

# Product catalogue refresh

- [x] Apply the supplied names, descriptions, prices, and sizes to the five existing outfits.
- [x] Add the mustard-yellow kurta set with its clean campaign photo and supplied details.
- [x] Add concrete product-detail tests and verify the fallback catalogue pages.
- [x] Confirm the yellow set's available sizes with the user: XS to XL.
- [x] Show the confirmed names, prices, descriptions and sizes on every page, including the yellow kurta set's own page.
- [x] Upload the mustard lotus kurta set to Shopify so it can be bought through Shopify checkout.
- [x] Remove the duplicate local Mustard Lotus Kurta Set entry so only the Shopify record supplies its frontend details.
- [ ] Update Shopify's stored titles, descriptions and prices to the confirmed values; the storefront connection is read-only, so this needs the store owner.

# Catalogue readiness

- [x] Add a dedicated, non-indexed panel comparing raw Shopify records with the confirmed catalogue; keep it direct-link only for now.
- [x] Flag name, price, size and sellable-variant availability differences, including missing and unconfirmed products.
- [x] Add comparison tests and verify loading, refresh, mismatch and ready states on desktop and mobile.

# Shopify live data

- [x] Make Shopify the source of truth for prices, compare-at prices, sizes and stock across shop, collections, homepage and product pages.
- [x] Block out-of-stock sizes and sold-out products; show an error instead of old prices when Shopify can't load.
- [x] Readiness page: label approved vs live prices; separate out-of-stock from set-up issues.
- [ ] Store owner: add stock in Shopify for sold-out outfits and confirm Navy Bloom, Rosewood and Ivory prices.

# Sold-out markers

- [x] Show a clear "Sold out" pill on every product card whose outfit has no buyable size, next to the price area.

# Shopify checkout redirect

- [x] Use only Shopify's absolute HTTPS `checkoutUrl`; remove local checkout fallbacks and preserve the cart payload unchanged.
- [ ] Store owner: configure a separate Shopify-hosted checkout subdomain. Shopify currently returns `www.houseofairaa.in/cart/c/...`, which points to this app and returns 404.
