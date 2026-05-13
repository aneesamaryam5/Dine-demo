# 🍽️ DineDemo — Dynamic Restaurant Website Platform

A premium, multi-restaurant SaaS demo platform built with Next.js 14, React, Tailwind CSS, and TypeScript.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Live Demo Routes

| Restaurant | URL |
|---|---|
| Golden Gate Grill | `/demo/golden-gate-grill` |
| Spice Route Dubai | `/demo/spice-route-dubai` |

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts
│   ├── page.tsx            # Home/landing page
│   ├── globals.css         # Global styles & CSS variables
│   └── demo/[slug]/
│       └── page.tsx        # Dynamic restaurant page
├── components/
│   ├── RestaurantApp.tsx   # Main app orchestrator (client)
│   ├── Navbar.tsx          # Sticky navbar with mobile menu
│   ├── CartSidebar.tsx     # Shopping cart drawer
│   ├── LeadModal.tsx       # Email capture popup
│   ├── ConfirmationModal.tsx # Booking/order confirmation
│   └── sections/
│       ├── HeroSection.tsx      # Parallax hero
│       ├── SpecialsSection.tsx  # Today's specials
│       ├── MenuSection.tsx      # Full menu with cart
│       ├── BookingSection.tsx   # Table reservations
│       ├── DealsSection.tsx     # Deals & promo codes
│       ├── FAQSection.tsx       # FAQ accordion
│       └── FooterSection.tsx    # Footer
├── data/
│   └── restaurants.json    # All restaurant data (NO hardcoding)
├── types/
│   └── index.ts            # TypeScript interfaces
├── lib/
│   ├── utils.ts            # Utilities (generateRef, formatPrice)
│   └── restaurants.ts      # Data fetching helpers
└── hooks/
    └── useCart.ts          # Cart state management
```

## ➕ Adding a New Restaurant

1. Open `data/restaurants.json`
2. Add a new restaurant object following the existing structure
3. Set a unique `slug` (e.g. `"saffron-nights-london"`)
4. Visit `/demo/saffron-nights-london` — it works automatically!

## 🎨 Dynamic Theming

Each restaurant uses CSS custom properties for theming:
- `--primary` → Main brand color (gold, red, etc.)
- `--accent` → Background accent color

All components use `var(--primary)` and `var(--accent)` dynamically.

## ⚙️ Tech Stack

- **Next.js 14** — App Router, SSG with `generateStaticParams`
- **React 18** — Client components with hooks
- **TypeScript** — Strict typing throughout
- **Tailwind CSS** — Utility-first styling
- **Lucide React** — Icon library
- **Google Fonts** — Playfair Display, Cormorant Garamond, DM Sans

## 🚀 Deployment

Deploy to Vercel in one click:

```bash
npm run build
vercel deploy
```

All routes are statically generated at build time for maximum performance.

## 📝 Key Features

- ✅ Multi-restaurant system from single JSON
- ✅ Dynamic CSS theming per restaurant
- ✅ Interactive menu with cart
- ✅ Table booking with confirmation
- ✅ Deals with copy-to-clipboard promo codes
- ✅ FAQ accordion
- ✅ Lead capture modal
- ✅ Sticky navbar with mobile drawer
- ✅ Parallax hero section
- ✅ Responsive (mobile-first)
- ✅ Reference number generator
- ✅ Restaurant not found page
- ✅ TypeScript throughout
