# Royal Rasoi — "Taste That Feels Like Home"

A full-stack restaurant food-ordering app: React + Vite frontend, Express + MongoDB backend.

```
royal-rasoi/
├── frontend/   React + Vite + Tailwind — the ordering site, user account, and admin dashboard
└── backend/    Express + MongoDB + JWT — REST API, seed data
```

The frontend works **standalone** out of the box (no backend required) using realistic mock
data stored in the browser via `localStorage`. Point it at the real backend any time by
flipping one env variable — see [Connecting frontend ↔ backend](#connecting-frontend--backend).

---

## 1. Quick start (frontend only, no backend needed)

```bash
cd frontend
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`). Everything works — browsing,
cart, checkout, order tracking, wishlist, coupons, login/register, and even an admin panel
(`/admin`, login `admin@royalrasoi.com` / `admin123`) — all backed by mock data + localStorage.
This is the fastest way to preview the UI.

## 2. Full stack (frontend + real backend + MongoDB)

### 2a. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI to your local MongoDB or a MongoDB Atlas connection string,
# and set JWT_SECRET to a long random string
npm run seed        # populates 60+ foods, 11 users, 4 coupons, 25 reviews, 12 demo orders
npm run dev          # starts the API on http://localhost:5000 (nodemon, auto-restarts)
```

You need a MongoDB instance reachable at `MONGO_URI`. Options:
- Local MongoDB: `mongodb://127.0.0.1:27017/royal-rasoi` (install MongoDB Community Server)
- MongoDB Atlas (free tier): create a cluster, get the connection string, paste into `.env`

Verify it's running:
```bash
curl http://localhost:5000/api/health
# {"success":true,"message":"Royal Rasoi API is running"}
```

### 2b. Frontend, pointed at the backend

```bash
cd frontend
npm install
cp .env.example .env
# edit .env: set VITE_USE_API=true (VITE_API_URL already points at http://localhost:5000/api)
npm run dev
```

With `VITE_USE_API=true`, the frontend now calls the real API for auth, the food catalog,
orders, reviews, wishlist and coupons instead of using mock data. Register a new account, or
log in with a seeded demo account (see below).

> **Note:** the Admin → "Manage Foods" and "Manage Coupons" screens still operate on local
> mock storage in this build regardless of `VITE_USE_API`. Everything else (dashboard stats,
> manage orders, manage users, the entire customer-facing site) talks to the real API when
> the flag is on. Use MongoDB Compass/Atlas, or extend `AdminFoods.jsx` / `AdminCoupons.jsx`
> to call the existing `POST/PUT/DELETE /api/foods` and `/api/coupons` endpoints, for full
> admin CRUD parity against the database.

---

## Demo logins

| Role     | Email                     | Password    |
|----------|---------------------------|-------------|
| Admin    | admin@royalrasoi.com      | admin123    |
| Customer | aarav@example.com         | password123 |
| Customer | priya@example.com         | password123 |

(In mock mode, the admin login is a hardcoded shortcut in `AuthContext.jsx`; in API mode,
these are real seeded accounts created by `npm run seed`.)

---

## Environment variables

**`backend/.env`** (copy from `backend/.env.example`)
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/royal-rasoi
JWT_SECRET=change_this_to_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

**`frontend/.env`** (copy from `frontend/.env.example`)
```
VITE_API_URL=http://localhost:5000/api
VITE_USE_API=false
```

---

## API documentation

Base URL: `http://localhost:5000/api`

### Auth
| Method | Route              | Access  | Body                                   |
|--------|---------------------|---------|-----------------------------------------|
| POST   | `/auth/register`    | Public  | `{ name, email, phone, password }`      |
| POST   | `/auth/login`       | Public  | `{ email, password }`                   |
| GET    | `/auth/profile`     | Private | —                                        |
| PUT    | `/auth/profile`     | Private | `{ name?, phone? }`                     |

### Foods
| Method | Route            | Access       | Notes                                                                 |
|--------|-------------------|--------------|------------------------------------------------------------------------|
| GET    | `/foods`          | Public       | Query: `search, category, veg, bestseller, spicy, minPrice, maxPrice, minRating, sort, page, limit` |
| GET    | `/foods/:id`       | Public       |                                                                        |
| POST   | `/foods`           | Admin        | Create a food item                                                    |
| PUT    | `/foods/:id`       | Admin        | Update a food item                                                     |
| DELETE | `/foods/:id`       | Admin        | Delete a food item                                                     |

### Orders
| Method | Route                  | Access  | Notes                                                    |
|--------|-------------------------|---------|-----------------------------------------------------------|
| POST   | `/orders`               | Private | `{ items:[{food,qty}], address, deliveryOption, paymentMethod, couponCode? }` — server re-prices every item and validates the coupon |
| GET    | `/orders`               | Private | Own orders (all orders if admin)                          |
| GET    | `/orders/:id`           | Private | Accepts Mongo `_id` or the human `orderCode` (e.g. `RR482913`) |
| PUT    | `/orders/:id/status`    | Admin   | `{ status }` — one of the order stages, or `Cancelled`    |

### Reviews
| Method | Route                | Access  | Body                              |
|--------|------------------------|---------|-------------------------------------|
| POST   | `/reviews`             | Private | `{ food, rating, comment }`         |
| GET    | `/reviews/:foodId`     | Public  |                                      |
| DELETE | `/reviews/:id`         | Private | Own review, or any review if admin  |

### Wishlist
| Method | Route                  | Access  |
|--------|--------------------------|---------|
| GET    | `/wishlist`              | Private |
| POST   | `/wishlist/:foodId`      | Private |
| DELETE | `/wishlist/:foodId`      | Private |

### Coupons
| Method | Route              | Access  | Body                          |
|--------|----------------------|---------|----------------------------------|
| GET    | `/coupons`           | Public  |                                  |
| POST   | `/coupons/apply`     | Public  | `{ code, subtotal }` — validates & previews, doesn't redeem |
| POST   | `/coupons`           | Admin   | Create a coupon                 |
| PUT    | `/coupons/:id`       | Admin   | Update a coupon                 |
| DELETE | `/coupons/:id`       | Admin   | Delete a coupon                 |

### Users (admin)
| Method | Route                    | Access  |
|--------|----------------------------|---------|
| GET    | `/users`                   | Admin   |
| GET    | `/users/admin/stats`       | Admin   | Dashboard summary: orders, revenue, customers, foods, pending orders |
| PUT    | `/users/:id`                | Admin   | `{ blocked?, role?, name?, phone? }` |
| DELETE | `/users/:id`                | Admin   |

All private routes require `Authorization: Bearer <JWT>`, returned from `/auth/login` and
`/auth/register`.

---

## Testing performed

- Every backend file passed `node --check` (syntax validation).
- The full Express app was booted end-to-end (routes, JWT middleware, error handler, async
  wrappers) with a stubbed database connection — confirmed `/api/health` responds correctly,
  the 404 handler fires for unknown routes, and validation errors are returned in the correct
  shape. A real MongoDB connection couldn't be exercised inside the sandbox this was built in
  (no outbound access to MongoDB's install servers or a local `mongod`), so run `npm run seed`
  and `npm run dev` locally to do a full live pass against real data.
- The frontend was built for production (`npm run build`) with zero errors and served via
  `vite preview` to confirm it renders and routes correctly.

---

## Tech stack

**Frontend:** React 19, Vite, React Router, Tailwind CSS, Framer-Motion-ready structure,
React Icons, Context API (Auth/Cart/Wishlist/Theme/Toast).

**Backend:** Node.js, Express, MongoDB + Mongoose, JWT auth, bcrypt password hashing, CORS,
Morgan request logging, centralized error handling.

---

## Admin login & demo credentials recap

```
Admin:    admin@royalrasoi.com / admin123
Customer: aarav@example.com    / password123   (or any seeded user, password123)
```

## Deployment notes

- **Frontend:** `npm run build` in `/frontend` produces a static `dist/` folder deployable to
  Vercel, Netlify, or any static host. Set `VITE_API_URL` / `VITE_USE_API` as build-time env
  vars on your host to point at your deployed backend.
- **Backend:** deployable to Render, Railway, Fly.io, or a VPS. Set the env vars from
  `backend/.env.example` in your host's dashboard, point `MONGO_URI` at MongoDB Atlas, and set
  `CLIENT_ORIGIN` to your deployed frontend's URL for CORS.

## Final testing checklist

- [ ] `cd backend && npm install && npm run seed && npm run dev` — API boots on port 5000
- [ ] `curl localhost:5000/api/health` returns `success: true`
- [ ] `cd frontend && npm install && npm run dev` — site boots on port 5173
- [ ] Browse menu, use search/filters/sort — results update
- [ ] Add items to cart, apply coupon `SAVE200`, verify totals
- [ ] Complete checkout (address → delivery → payment) — order confirmation shows
- [ ] Track order — status progresses automatically (mock) or via Admin → Manage Orders (API)
- [ ] Register a new account, log in, log out
- [ ] Add/remove wishlist items
- [ ] Submit a review on a food details page
- [ ] Log in as admin, view dashboard stats, manage orders/users
