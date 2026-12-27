# Shop by Design

`/shop-by-design` contains 26 user-provided artwork previews: ten newest designs in the opening collection, and sixteen existing designs from the migration, optimized for display from the original PNGs. The existing `/shop` and all Printify and Payhip product links remain unchanged. This gallery does **not** create a shopping cart, process payments, or promise that any item or customization exists. At launch-review time Fourthwall's catalog has no verified live offers.

## Add verified offers later

Keep artwork ids stable in `src/shop-designs.js`. When each matching product is actually published, confirm its Fourthwall offer ID, exact artwork association (compare title and product image to the master PNG), and its public HTTPS product permalink by opening the storefront while signed out. Ensure available product/options and successful product page rather than the coming-soon storefront. Record verification date, and add one object per real product to `verifiedOffers`:

```js
{designId: '<stable existing design id>', provider: 'Fourthwall', status: 'verified-live', offerId: '<actual offer id>', title: '<actual product name>', url: '<verified https://.../products/... permalink>', checkedAt: '<ISO date>'}
```

No sample records are active. The view only shows explicitly verified-live offers matching the exact design ID, with no prices or colors cached; shoppers use the provider page for real stock, pricing, colors, sizes and ordering. Remove or mark inactive any offer that is unpublished or stops matching its artwork. Never paste a mockup, generic storefront, account dashboard, fake URL or an unrelated product as an offer. No API token belongs in this front-end repo.

The large PNG and JPG originals are retained separately by the owner. Only optimized, non-print-resolution WebP preview images are in this gallery. For new designs follow the same naming, accessibility and mapping patterns and run `npm test && npm run build`.
