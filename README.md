# Cupins — Bakery Website

A complete, production-ready bakery website built with Next.js (App Router), TypeScript, and Tailwind CSS. Includes product browsing, a working cart, and three validated enquiry forms (Contact, Order Enquiry, Custom Cake Order) backed by real API routes.

---

## 1. Tech Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** (CSS-first theme, no `tailwind.config.js` needed — theme tokens live in `src/app/globals.css`)
- **Zod** for shared client + server form validation
- **lucide-react** for icons
- **@fontsource/playfair-display** + **@fontsource/poppins** — self-hosted fonts (no Google Fonts network call at runtime)

No database, payment provider, or email service is wired up yet — see [Section 9](#9-features-that-still-require-an-external-service) for what's stubbed in and ready to connect.

---

## 2. Folder Structure

```
src/
├── app/                        # Routes (Next.js App Router)
│   ├── page.tsx                 # Home
│   ├── layout.tsx                # Root layout: fonts, metadata, providers
│   ├── not-found.tsx             # 404 page
│   ├── sitemap.ts                # Auto-generated /sitemap.xml
│   ├── robots.ts                 # Auto-generated /robots.txt
│   ├── icon.svg                  # Favicon (auto-detected by Next.js)
│   ├── products/
│   │   ├── page.tsx               # Product listing (search/filter/sort)
│   │   └── [slug]/page.tsx        # Product details
│   ├── custom-cake/page.tsx      # Custom Cake Order
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── cart/page.tsx
│   ├── order-enquiry/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms-and-conditions/page.tsx
│   └── api/
│       ├── contact/route.ts       # POST — contact form
│       ├── order-enquiry/route.ts # POST — order enquiry
│       └── custom-cake/route.ts   # POST — custom cake request
├── components/
│   ├── layout/                  # Navbar, MobileMenu, Footer
│   ├── product/                 # ProductCard, ProductGrid, ProductFilter, CategoryCard, ...
│   ├── cart/                    # CartDrawer, CartIconButton, CartPageClient
│   ├── forms/                   # ContactForm, OrderEnquiryForm, CustomCakeForm
│   ├── home/                    # Hero, WhyChooseUs, CustomCakeTeaser, ContactCTA
│   └── ui/                      # Button, FormFields, Feedback (spinner/success/error/empty state)
├── data/
│   ├── products.ts               # EDITABLE sample product catalog
│   └── categories.ts             # EDITABLE category list
├── lib/
│   ├── site-config.ts            # EDITABLE business name/phone/email/domain
│   ├── validation.ts             # Zod schemas (shared client + server)
│   ├── sanitize.ts               # Server-side input sanitisation
│   ├── rate-limit.ts             # In-memory API rate limiting
│   ├── submissions-store.ts      # Database-ready storage abstraction
│   ├── cart-context.tsx          # Cart state (React Context + localStorage)
│   └── use-form-submit.ts        # Shared form submission hook
└── types/index.ts                # Shared TypeScript types
```

---

## 3. Installation

Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
npm install
```

## 4. Local Development

```bash
npm run dev
```

Visit **http://localhost:3000**.

Other useful commands:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # ESLint
```

---

## 5. Environment Variables

Copy the example file:

```bash
cp .env.example .env.local
```

Currently only one variable is used:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your production domain. Used for canonical URLs, Open Graph tags, and the sitemap. Defaults to a placeholder if unset. |

`.env.example` also documents (commented out) variables you'll add later for a database or email service — see Section 9.

**Never commit `.env.local`** — only `.env.example` (with placeholder values) belongs in version control.

---

## 6. Editing Content

### Business name, phone, email, domain
Edit **`src/lib/site-config.ts`**. Every page reads from this one file, so a phone/email update here updates the whole site (navbar, footer, contact page, WhatsApp link, structured data, etc.).

### Products, prices, descriptions
Edit **`src/data/products.ts`**. Each product is a plain object:

```ts
{
  id: "p-001",
  slug: "chocolate-truffle-cake",   // used in the URL /products/chocolate-truffle-cake
  name: "Chocolate Truffle Cake",
  price: 599,                        // EDIT ME
  images: [{ src: "...", alt: "..." }],
  variants: [{ id: "v-one", label: "1 kg", priceModifier: 450 }],
  isFeatured: true,                  // shows on the home page
  ...
}
```

Add a new product by adding a new object to the array — no other file needs to change. Slugs must be unique and URL-safe.

### Categories
Edit **`src/data/categories.ts`**.

### Images
All current images are placeholder photography from Unsplash. To replace them:
1. Swap the `src` URL in `products.ts` / `categories.ts` for your own image (a hosted URL, or a file placed in `/public` and referenced as `/your-image.jpg`).
2. If you host images on a domain other than Unsplash, add that domain to `images.remotePatterns` in `next.config.ts`, or Next.js's Image component will reject it.
3. Always keep the `alt` text accurate and descriptive.

### Legal pages
`privacy-policy/page.tsx` and `terms-and-conditions/page.tsx` contain general, editable placeholder legal text. **Have these reviewed by a legal professional** before relying on them — this project does not provide legal advice.

---

## 7. Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository. Vercel auto-detects Next.js — no build configuration is needed.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` set to your production URL (e.g. `https://cupins.vercel.app`, or your custom domain once you have one).
4. Click **Deploy**.

Alternatively, from the CLI:

```bash
npm install -g vercel
vercel
```

## 8. Connecting a Custom Domain

1. In the Vercel dashboard, open your project → **Settings → Domains**.
2. Add your domain (e.g. `cupins.com`).
3. Vercel will show DNS records (typically an `A` record or `CNAME`) — add these at your domain registrar.
4. Once DNS propagates (can take a few minutes to a few hours), Vercel issues an SSL certificate automatically.
5. Update `NEXT_PUBLIC_SITE_URL` in your Vercel project's environment variables to match the final domain, then redeploy so canonical URLs/sitemap/Open Graph tags stay correct.

---

## 9. Features That Still Require an External Service

The site is fully functional out of the box, but the following are intentionally stubbed so you can connect real services when ready:

| Feature | Current behaviour | To make it permanent/production-grade |
|---|---|---|
| **Form submissions storage** | Stored in an in-memory array (`src/lib/submissions-store.ts`) — works immediately, but resets on server restart/redeploy and isn't shared across multiple server instances. | Implement the same `insert/all/clear` interface against a real database (Postgres via Supabase/Neon, MongoDB, PlanetScale, etc.), typically via an ORM like Prisma or Drizzle. Swap the `submissionsStore` export — no API route code needs to change. |
| **Email/SMS/WhatsApp notifications on submission** | None — submissions are stored but nobody is proactively notified. | Add a service like Resend, SendGrid, or Postmark inside the three API routes (`src/app/api/*/route.ts`) after a successful `submissionsStore.insert(...)` call. |
| **Rate limiting at scale** | In-memory, per-server-instance (`src/lib/rate-limit.ts`). Fine for a single instance/low traffic. | Swap for an edge/KV-backed limiter (Vercel KV, Upstash Redis) behind the same `checkRateLimit` function signature. |
| **Online payments** | Not implemented (per the original spec — cart flows into an enquiry, not checkout). | Integrate Razorpay/Stripe/PayU if you want direct payment collection. |
| **Product data at scale** | Products live in a static TypeScript file (`src/data/products.ts`), rebuilt with the site. Fine for a menu that changes occasionally. | Move to a CMS (Sanity, Contentful) or database if you need non-developers to update products without a redeploy. |
| **Delivery-area / map display** | Not included — no address was provided. | Add once a real shop address and delivery radius are available. |

---

## 10. What Was Tested

- Production build (`next build`) — passes with zero errors.
- `next lint` — zero errors, zero warnings.
- All page routes return `200`; invalid product slugs and unknown paths correctly return the custom `404` page.
- All three API routes tested with valid payloads (`201 Created`), invalid payloads (`400` with field-level errors), and bot honeypot submissions (silently accepted, not stored).
- Rate limiting verified (`429 Too Many Requests` with a `Retry-After` header after 5 requests/minute per route per IP).
- Cart add/remove/update-quantity/clear, and persistence across a simulated reload, verified.
- Mobile menu, cart drawer, and all forms checked for keyboard focus handling and ARIA labelling.
