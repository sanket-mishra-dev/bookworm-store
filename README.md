# 📚 Bookworm Store

A responsive online bookstore front end built with React 19 and TypeScript, covering the journey from browsing to order confirmation.

**[Live demo](https://sanket-mishra-dev.github.io/bookworm-store)** · **[Source code](https://github.com/sanket-mishra-dev/bookworm-store)**

> **Note:** This is a front-end demonstration. Books, users, orders and payments are simulated by a mock API, and no money is charged. Please do not enter real card or banking details.

## Try it

| | |
|---|---|
| Demo login | `demo@bookworm.com` / `password` |
| Guest access | Shop and check out without an account (no order history) |
| Coupons (at checkout, minimum ₹200) | `SAVE50` (₹50), `WELCOME` (₹75), `BOOK10` (₹100), `FIRST20` (₹200) |

## Features

- **Discover:** home page with hero banner, genre shortcuts, and Featured, Bestseller and New Launch collections
- **Search and filter:** by category, language and format, with sorting by price, rating or newest, pagination and a mobile filter drawer
- **Book details:** full book information, format selection and add to cart
- **Cart:** quantity management with tax and delivery breakdown; the cart is kept between visits
- **Checkout:** validated address form, saved address option and coupon codes
- **Payment (simulated):** credit card, debit card, UPI and wallet
- **Orders:** order history, reorder, and cancellation within 48 hours (signed-in users)
- **Experience:** light and dark themes, responsive layout and notifications

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript, Material UI 9 |
| Build | Vite 8 |
| State | Redux Toolkit |
| Routing | React Router 7, with lazy-loaded pages and protected routes |
| Forms | React Hook Form with Zod |
| Hosting | GitHub Pages |

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/sanket-mishra-dev/bookworm-store.git
cd bookworm-store
npm install
npm run dev
```

The app opens at `http://localhost:3000/bookworm-store/`.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Build and publish to GitHub Pages |

## Project structure

```
src/
├── app/         # Root component
├── components/  # Reusable UI components
├── layouts/     # App and authentication layouts
├── pages/       # One folder per screen
├── routes/      # Route definitions and guards
├── services/    # Mock API and sample data
├── store/       # Redux store and slices
├── theme/       # Design tokens and light/dark themes
├── types/       # Shared TypeScript types
└── utils/       # Pricing, formatting and validation
```

## Backend readiness and current limits

Data access is concentrated in `src/services/mockApi`, which gives a clear place to connect a Node.js/Express API. A production release would also need:

- Server-side authentication, authorisation and price and coupon validation
- A database, so that orders persist after a page reload
- A certified payment gateway in place of the simulated payment form
- Automated tests
