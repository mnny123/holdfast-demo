# HoldFast Co. Demo E-Commerce Site 🌅

A demonstration single page shopping website for a social enterprise that
sells stubby holders and water bottles printed with recovery positive
slogans, stocked in liquor and grocery stores, with **100% of profits going
to alcohol and drug addiction recovery programs**.

Built with **Vite + React 19 + Tailwind CSS 4**. Runs fully offline with no
external accounts, API keys, image services or payment providers.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

> **Note:** Node.js 22 was installed for this machine at `~/.local/node22`
> (user level, no admin rights). If `npm` isn't found in a new terminal,
> make sure your shell has: `export PATH="$HOME/.local/node22/bin:$PATH"`

Other commands: `npm run build` (production build to `dist/`) and
`npm run preview`.

## Live site and deploying

The site is public at **https://mnny123.github.io/holdfast-demo/** and the
code lives at https://github.com/mnny123/holdfast-demo.

To publish changes, commit and push to main, then run:

```bash
./deploy.sh
```

The script builds with the `/holdfast-demo/` base path, copies the app as
`404.html` (the GitHub Pages fallback that makes deep links to product
pages work) and force pushes `dist/` to the `gh-pages` branch, which
GitHub Pages serves.

## The product lineup

Exactly three products, each available in five colours:

| Product | Price | Slogan (placeholder) |
| --- | --- | --- |
| Stubby Holder (flagship) | $11.95 | Hold Fast, Mate |
| Premium Insulated Metal Bottle | $35.00 | Stronger Every Sunrise |
| Clear Plastic Water Bottle | $17.95 | One Day at a Time |

## What's in the demo

- **Hero.** Full viewport sunrise hero with mission headline, Shop Now
  (smooth scroll) and Donate Now buttons and a sticky nav with cart badge.
- **Our Cause.** The zero profit model, impact stat cards and a three step
  "how it works".
- **Products.** Wheel style carousel of the three products that auto
  rotates every 3s, pauses on hover or interaction, with arrows, dots,
  click to centre and keyboard (left/right) support. Product images are
  self contained SVG mockups.
- **Product detail pages.** Every product is clickable (carousel and cart)
  and opens its own route at `/product/<id>` with a back button. Each page
  has a large mockup that recolours live, the slogan and price, a realistic
  placeholder description with specs and care instructions, five colour
  swatches, a quantity selector, a prominent Add to Cart button and a
  reminder that 100% of profits fund recovery support.
- **Cart.** Slide out drawer with per colour line items (the same product
  in two colours shows as two lines), quantity steppers, remove buttons
  and AUD totals. In memory for the session.
- **Checkout.** Realistic modal with an order summary that shows each
  item's colour, shipping fields and Apple Pay, Google Pay and card
  options. **Nothing is validated, stored or sent.** Every payment path
  shows a friendly "payments aren't live yet" notice.
- **Donate.** Charity style modal (presets, custom amount, one off or
  monthly) that likewise shows a "donations aren't active yet" notice.
- **Case study section.** Placeholder Sunrise House story with results
  and a quote, sitting between Impact and the FAQ.
- **Enquiry form.** Contact section with a response time promise (two
  business days). Submitting routes to a thank you page. Nothing is sent.
- **Extra pages.** Custom 404 page, privacy policy page and thank you
  page, each with breadcrumbs, unique titles and meta descriptions.
- **Trust and SEO extras.** robots.txt, social share image with Open
  Graph and Twitter tags, LocalBusiness and FAQPage structured data,
  internal links throughout (footer quick links, related products,
  breadcrumbs) and a sticky mobile call to action bar.
- Polish: scroll reveal animations, cart badge bounce, "Added to cart"
  toast, focus trapped modals with Escape to close, reduced motion
  support, semantic HTML and ARIA labelling (all imagery is SVG with
  descriptive labels, the alt text equivalent).

## Hidden site editor (dev tools)

The word "dev" in the footer small print opens the site editor login.
Signed-in editors get a floating toolbar. Switch on **Edit text**, click
any outlined text on the page, retype it and click away to save. Clearing
a text restores its original wording. Edited product names flow through to
the cart and checkout too.

Two modes:

- **Local preview** (before Firebase is connected). No login exists and
  edits save to the current browser only.
- **Firebase mode**. Edits save to Firestore and appear for every visitor
  live. Logins are Firebase email and password accounts, and only logins
  on the owner's allowlist can save changes. The owner account (set in
  `src/lib/firebaseConfig.js` and `firestore.rules`) gets a **Manage
  logins** panel to create new email and password combos and grant or
  revoke their editing power. Enforcement happens in Firestore security
  rules, not just in the interface.

To connect Firebase follow the numbered steps in
`src/lib/firebaseConfig.js` (about 10 minutes, free tier is plenty).

## Writing style rule

Site copy contains no em dashes and no Oxford commas. Keep it that way in
any new text added to this project.

## ⚠️ Placeholder content

Everything brand related is invented for the demo and marked in the code
(see `src/data/products.js`):

- **Brand name** "HoldFast Co." with its logo and tagline
- **All product slogans**, names, descriptions, specs, colours and prices
- **Impact statistics** (people supported, dollars donated, stores and
  programs)
- **The dollar breakdown percentages** in the Impact section
- **All testimonials** (fictional people and stories)
- **The Sunrise House case study** (fictional program, results and quote)
- **The privacy policy** (sketch only, not legal advice)
- **The local business schema** in index.html (address, phone and hours)
- **Contact details, social links and the stockist email** in the FAQ and
  footer
- No orders or donations are processed anywhere and no payment provider is
  integrated. The National AOD Hotline number (1800 250 015) is real.

## File structure

```
holdfast-demo/
├── index.html                 # Entry HTML (emoji favicon, meta)
├── package.json
├── vite.config.js             # Vite + React + Tailwind 4 plugins
└── src/
    ├── main.jsx               # React root
    ├── App.jsx                # Page layout, /product/<id> routing, overlays
    ├── index.css              # Tailwind import, animations, reduced motion
    ├── data/products.js       # ALL placeholder content + AUD formatter
    ├── context/CartContext.jsx# In-memory cart keyed by product + colour
    ├── hooks/useFocusTrap.js  # Focus trap + body scroll lock for overlays
    └── components/
        ├── Navbar.jsx         # Sticky nav, logo mark, cart badge, mobile menu
        ├── Hero.jsx           # Full viewport hero
        ├── Cause.jsx          # Mission, stat cards, how it works
        ├── ProductCarousel.jsx# Auto rotating wheel carousel (3 products)
        ├── ProductPage.jsx    # Product detail route with colours + quantity
        ├── ProductImage.jsx   # SVG mockups (metal, plastic, stubby)
        ├── Impact.jsx         # Dollar breakdown bar + testimonials
        ├── Faq.jsx            # Accordion
        ├── Footer.jsx         # Contact, socials, donate CTA, demo notice
        ├── CartDrawer.jsx     # Slide out cart with per colour lines
        ├── CheckoutModal.jsx  # Demo checkout (no real payments)
        ├── DonateModal.jsx    # Demo donation flow (no real payments)
        ├── NoticeModal.jsx    # "Not live yet" friendly notice
        ├── Modal.jsx          # Accessible modal primitive
        ├── Reveal.jsx         # Scroll reveal wrapper
        └── Toast.jsx          # "Added to cart" toast
```
