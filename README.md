# Product Page

A product detail page built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

The page uses Server Components for data fetching and small Client Components only where browser interaction is required.

## Features

- Server-rendered product information
- Interactive product image gallery
- Generated product photography for every mock catalogue item
- Dark and light mode with saved preferences and a responsive bulb toggle
- The selected gallery image is stored with cart items
- Live cart badge showing the total item quantity
- Full-height cart drawer with smooth open/close transitions and an X close button
- Remove individual items from the cart with immediate badge updates
- Quantity, coupon, cart, delivery, and wishlist controls
- Server-side coupon validation through a Server Action
- Streamed reviews and recommendations with React `Suspense`
- Loading skeletons while content is fetched
- Route-level error handling with retry support
- Browser alerts replaced with clear inline status messages
- Recently viewed products stored in the browser
- Reusable API and UI components

## Architecture

```text
app/
├── api/                          # Mock Route Handlers
│   ├── delivery/estimate/
│   ├── products/[id]/
│   ├── recommendations/
│   └── wishlist/
├── components/
│   ├── product-gallery.tsx       # Client Component
│   ├── product-information.tsx   # Server Component
│   ├── product-purchase.tsx      # Client Component
│   ├── product-selection.tsx     # Shared gallery/cart selection
│   ├── product-tabs.tsx          # URL-driven tabs
│   ├── recently-viewed.tsx       # Client Component
│   ├── recommendations.tsx       # Async Server Component
│   ├── reviews.tsx               # Async Server Component
│   ├── skeletons.tsx
│   └── stars.tsx
├── lib/
│   ├── api.ts                    # Server-side API functions
│   └── mock-data.ts              # Shared mock products and reviews
├── actions.ts                    # Server-side coupon validation
├── error.tsx                     # Route error boundary
├── loading.tsx                   # Route loading UI
├── page.tsx                      # Main Server Component
└── types.ts
```

The product is fetched by `page.tsx`. Reviews and recommendations are fetched by separate async components, allowing each section to stream independently.

## Cart storage

Cart items are stored in browser `localStorage` under the `cart` key. The shared logic lives in `app/lib/cart.ts`, while `app/components/cart-widget.tsx` displays the badge and drawer.

The cart persists after a page reload and updates immediately when an item is added. Because it is browser storage, it is not synchronized between devices or saved to a database.

## Environment variables

Create `.env.local` in the project root:

```env
API_BASE_URL=http://localhost:3000
ADMIN_AUTH=your-secret
IMAGE_HOSTNAME=images.example.com
```

- `API_BASE_URL` is the origin serving the API routes.
- `ADMIN_AUTH` is optional and is sent as a Bearer token by server-side API requests.
- `IMAGE_HOSTNAME` allows `next/image` to optimize images from that remote hostname. Enter only the hostname, without `https://` or a path.

Do not expose `ADMIN_AUTH` with a `NEXT_PUBLIC_` prefix.

## Mock API routes

```text
GET    /api/products/:productId
GET    /api/products/:productId/reviews?sort=newest
GET    /api/recommendations?productId=:productId&category=:category
GET    /api/delivery/estimate?postcode=:postcode&productId=:productId
POST   /api/wishlist
DELETE /api/wishlist
```

These routes use in-memory mock data and are intended for development and assessment purposes. Wishlist responses are not persisted to a database.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The default product ID is `1`. Select another product with the query string:

```text
http://localhost:3000/?productId=123
```

Tabs are stored in the URL so they survive reloads and can be shared:

```text
http://localhost:3000/?productId=123&tab=reviews
```

Reviews can be sorted with:

```text
http://localhost:3000/?productId=123&tab=reviews&sort=highest
```

Supported tabs are `description`, `reviews`, and `delivery`. Supported sort values are `newest`, `highest`, and `lowest`.

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```
