# Brikon Home Paintingainting

Marketing and service-booking web application for **Brikon Home Paintingainting** — showcasing interior/exterior paints, waterproofing, wood finishes, interactive colour tools, a painting cost estimator, store locator, and free site-survey booking.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`) with custom theme tokens in `app/globals.css`
- **Fonts:** `Fredoka` (headings) and `Manrope` (body) via `next/font/google`
- **Media:** `next-cloudinary` for optimised Cloudinary video & poster delivery

## Features

- **Hero Carousel & Booking Form:** Full-width photo carousel paired with a validated site-survey lead form (`components/BookingForm.tsx`, `lib/lead.ts`) and an interactive lead popup (`components/LeadPopup.tsx`).
- **Book Our Service:** Service category cards for interior painting, exterior painting, waterproofing, wood solutions, and home-type categories (`components/BookOurService.tsx`).
- **Why Choose Us & Video Showcase:** Service highlights paired with an interactive Cloudinary-backed video carousel (`components/WhyChooseUs.tsx`, `components/MediaShowcase.tsx`).
- **Colour Tools:** Curated Colour of the Year showcase (`components/ColourOfTheYear.tsx`) and an interactive Colour Explorer with room preview (`components/ColourExplorer.tsx`, `components/RoomArt.tsx`) that sends selected shades directly to the booking form.
- **Product Catalogue:** Tiered paint products across Interior, Exterior, Waterproofing, and Wood categories (`components/Products.tsx`).
- **Cost Calculator:** Interactive painting cost estimator by space, job type, finish tier, and carpet area (`components/CostCalculator.tsx`).
- **Store Locator & FAQs:** Searchable store list by city or pincode (`components/StoreLocator.tsx`), expandable FAQs, and a floating WhatsApp button (`components/WhatsAppButton.tsx`).

## Getting Started

### Prerequisites

- Node.js 22+ (recommended for `next-cloudinary` v7)
- npm

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root (ignored by Git via `.gitignore`):

```bash
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

> **Note:** Keep private credentials (such as `CLOUDINARY_URL` or API secrets) strictly server-side—never prefix them with `NEXT_PUBLIC_` or commit `.env*.local` files to version control.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server with Turbopack |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |

## Project Structure

```text
├── app/
│   ├── globals.css        # Tailwind v4 imports, @theme design tokens, base styles
│   ├── layout.tsx         # Root layout, Google Fonts (Fredoka, Manrope), metadata
│   └── page.tsx           # Landing page assembling all sections
├── components/
│   ├── modal/             # Reusable accessible modal component
│   ├── BookOurService.tsx
│   ├── BookingForm.tsx
│   ├── ColourExplorer.tsx
│   ├── ColourOfTheYear.tsx
│   ├── CostCalculator.tsx
│   ├── Header.tsx
│   ├── HeroCarousel.tsx
│   ├── LeadPopup.tsx
│   ├── MediaShowcase.tsx
│   ├── Products.tsx
│   ├── RoomArt.tsx
│   ├── StoreLocator.tsx
│   ├── WhatsAppButton.tsx
│   └── WhyChooseUs.tsx
├── lib/
│   ├── cloudinary.ts      # Cloudinary video & still-frame poster URL helpers
│   ├── data.ts            # Sample services, colour families, products, stores, FAQs
│   ├── lead.ts            # Shared lead form types and validation rules
│   └── ui.ts              # Shared Tailwind class helpers
├── public/
│   ├── hero/              # Hero carousel images
│   └── services/          # Service card images
├── next.config.ts
└── tsconfig.json
```

## Customisation

- **Business content & sample data:** Update phone numbers, services, shade families, products, steps, FAQs, and store addresses in `lib/data.ts`.
- **Brand colours & typography:** Edit the `@theme` tokens in `app/globals.css`.
- **Cloudinary videos:** Update the video public IDs in `components/WhyChooseUs.tsx` and the cloud configuration in `lib/cloudinary.ts`.
- **WhatsApp contact:** Update `WHATSAPP_NUMBER` and `MESSAGE` in `components/WhatsAppButton.tsx`.

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Add `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` in **Project Settings → Environment Variables**.
3. Deploy — Vercel runs `npm run build` automatically.
