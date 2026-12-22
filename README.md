# CREATIVE CO.
Portfolio demonstration by Harika Kondipudi. Browsing and Add to Bag only; no checkout or backend.

    npm install
    npm run dev        # http://localhost:3000

Publish: push to GitHub and import into Vercel (no settings needed).

- Products, names, prices, copy: `lib/products.js`
- Photos: `public/products/`. They were cut from low-resolution collages; replace a file
  (same name, portrait 4:5, transparent background) with a larger original for a sharper page.
- Rotating views: `<name>-front/left/back/right.webp`, listed in `lib/products.js`. These are
  photographs, not 3D models. A real 360 needs 24-36 evenly spaced frames or a GLB file (not yet supported).
- The homepage still needs matching to your reference image.
- Fabric and size chart text is demonstration copy.
- The product artwork includes band and film logos and photos from other sources. Keep the
  demonstration notice, and check you may show each image before publishing widely.
