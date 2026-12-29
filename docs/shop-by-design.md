# Shop by Design

The gallery uses optimized artwork previews and links to the matching public Fourthwall product pages. The shop retains the existing Printify and Payhip options. The provider handles inventory, variants, current pricing and checkout.

On December 28, 2026, 37 available, public offers were verified against the merchant catalog, with their exact primary product previews. See You in Valhalla offers a T-shirt, hoodie and black mug. Archived dog mugs are excluded, and artwork without a public listing stays hidden. The visual chooser shows only actual products, rather than implying arbitrary catalog blanks are orderable. The two certificate listings are physical prints. The circular hammer mug uses the logo artwork.

Update the listing rows and preview URLs in src/shop-designs.js only after checking the exact artwork, ID, slug, availability and signed-out page. Remove unpublished listings. Artwork without a listing stays out of the gallery automatically. Keep private merchant data, print files and credentials out of the repository. Run npm test and npm run build, then check the grid and dialogs at phone and desktop widths.
