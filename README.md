# MaRa Studio11 — Luxury Nail Studio Website

A premium, boutique beauty website for **MaRa Studio11** (Nail by MaRa), Koyambedu, Chennai.
Cream + rose-gold + plum luxury aesthetic with glassmorphism, soft gradients and Framer Motion animations.

## Tech Stack
React · Vite · TypeScript · Tailwind CSS · Framer Motion · SwiperJS · React Hook Form · Lucide Icons

## Getting Started
```bash
npm install
npm run dev      # start local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Sections
Navbar · Hero + Floating Booking Card · About · Why Choose Us · Services · ₹1999 Combo Offer ·
Price Menu · Gallery (filterable masonry) · Nail Inspiration slider · Testimonials · Instagram feed ·
Appointment Process · FAQ · Contact (WhatsApp form + map) · Footer · Floating WhatsApp button.

## Booking
Every "Book" action opens WhatsApp to **+91 8056570060** with a pre-filled message.
The contact form composes the enquiry and hands off to WhatsApp on submit.

## Customization notes
- **Business info & links:** `src/data/site.ts` (phone, email, address, Instagram, WhatsApp messages).
- **Photos:** currently Unsplash placeholders in `src/data/site.ts` → `IMG`. Replace with real
  studio photos (drop them in `public/` and reference as `/your-photo.jpg`).
- **Logo:** recreated as a rose-gold serif/script wordmark in `src/components/Logo.tsx`. To use the
  real logo image, drop it in `public/` and swap the medallion for an `<img>`.
- **Colors, fonts, shadows:** `tailwind.config.js` + `src/index.css`.
