# MAYALISHA STORE — Fashion & Beauty Store

Responsive React + Vite marketplace storefront for Pakistani women's eastern wear, men's eastern wear, beauty, groceries and home essentials.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Implemented frontend
- Marketplace homepage, responsive navigation, promotional carousel and category collections
- Pakistani fashion demo collection: stitched and unstitched lawn/cotton suits, embroidered eastern wear, shalwar kameez, kurtas and waistcoat looks
- Fashion style-inspiration labels (Gul Ahmed, Khaadi, Sapphire, Alkaram Studio and J.) kept separate from genuine brand attribution
- Prepared brand filters for verified authentic stock; demo items are labelled MAYALISHA STORE, not falsely attributed to those brands
- Grocery department retained with pantry demo products
- Product search across names, brands, descriptions and colours; product-type, size, colour, price, rating, discount and stock filters
- Direct category and product URLs with browser back/forward support
- Product detail views with image gallery, descriptions, variants, stock indication and product structured data
- Admin product editor supports up to five image URLs or compressed photo uploads per product
- Genuine brand filters require an explicit authenticity verification flag; style-inspired items remain separate and are never passed off as official branded stock
- Dedicated wishlist page and shopping bag persisted in browser local storage
- Variant selection with separate cart lines for each size or option
- Quantity controls and stock-aware add-to-bag behaviour
- Customer checkout form (name, validated phone, city, address and notes)
- Customer FAQ section and WhatsApp support handoff
- WhatsApp order handoff with product lines, quantities and customer details
- Local admin preview: create, edit and delete products
- Local orders view with order status updates and CSV export
- Dedicated stock-control screen with live low-stock and out-of-stock states
- About, Contact, Shipping, Returns & Exchanges, Privacy and Terms pages
- Responsive admin, product detail and checkout layouts
- Dynamic page titles, meta descriptions, canonical URLs, social metadata and noindex admin routes
- robots.txt, custom favicon, web manifest and production sitemap generation
- Product, category and information route HTML pre-rendering with unique titles, descriptions, canonical URLs, Open Graph tags, product/page schemas and breadcrumbs
- Private wishlist/admin routes pre-rendered with noindex metadata and a branded real 404 page
- Sitemap, robots and canonical-route validation in GitHub Actions on every push

## Important production requirements
The starter catalogue entries are demo content only, including Pakistani fashion and grocery examples. Replace their names, images, prices, availability, and stock with approved real store data before launch. Fashion inspiration labels do not mean the items are genuine Gul Ahmed, Khaadi, Sapphire, Alkaram Studio or J. merchandise. The listed Pexels fashion photos are free-to-use stock photos; check current license terms before production use. Customer ratings are intentionally not prefilled.

The admin preview, product catalogue and orders currently use the current browser's local storage. They are not shared across devices and are not protected by authentication. Do not use this as a live multi-user commerce backend.

Before public launch, connect:
1. Firebase Authentication with a verified owner/admin role.
2. Firestore with strict security rules for products, inventory and orders.
3. Cloudinary (or another managed image host) for product image uploads.
4. Server-side order validation, stock reservation and order status permissions.
5. Confirmed delivery charges, delivery policy, returns policy and customer support details.
6. Verified brand email, social URLs, WhatsApp business number and real product content.
7. Final accessibility, SEO, mobile and production build checks.

Firebase has intentionally not been configured because the Firebase project has not yet been created.

## Deployment
- Build command: `npm run build` (generates sitemap and pre-rendered route metadata)
- Validate generated production files: `npm run validate:build`
- Output directory: `dist`
- Set `SITE_URL` to the final HTTPS custom domain in the deployment environment. Cloudflare Pages can use `CF_PAGES_URL` for previews, but the production custom domain should be configured explicitly.
- The shipping and returns pages describe the current WhatsApp confirmation flow. Confirm final delivery coverage, charges, payment options and return eligibility with the store owner before launch.
