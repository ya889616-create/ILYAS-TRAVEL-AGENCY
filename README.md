# LOGIN TRAVEL AGENCY
**Tagline:** *Explore the World, Travel Without Limits.*

A full-stack luxury national & international travel booking platform built with **Next.js (App Router), TypeScript, Tailwind CSS, Node.js API Routes, and SQLite (with PostgreSQL/Supabase schema support)**.

## Implemented Pages (18 Routes)
1. `/` – Home Page (Hero, quick search, National & International previews, Packages, Private Jets, Airlines, Food & Hospitality)
2. `/national-tours` – National Tours across 15 Pakistan destinations + Pakistan Transport Booking System (Small Vehicles, Coaster/Bus, Hiace/Grand Cabin)
3. `/national-tours/[slug]` – National Destination Details
4. `/international-tours` – International Tours across 10 premium countries departing Pakistan
5. `/international-tours/[slug]` – Country Details Page (attractions, galleries, hotels, airlines, food, itinerary, visa guide)
6. `/airlines` – International Airline Selection + GDS/Indicative Flight Availability Search
7. `/private-jets` – Private Jet Selection (5 categories from Citation Mustang to Gulfstream G450) & Charter Request Form
8. `/hotels` – Hotel Booking & Suites (Standard, Deluxe, Luxury, Family rooms)
9. `/packages` – International Tour Packages (Package A 10-Day, Package B 20-Day, Package C 27-Day)
10. `/booking` – Complete Booking Checkout & Tokenized/Reference Payment System
11. `/dashboard` – Customer Dashboard (bookings, status, printable invoices, profile edit, cancellations)
12. `/admin` – Protected Admin Dashboard (CRUD for destinations, vehicles, airlines, jets, hotels, packages, bookings, payments, photo uploads, contact/map/payment settings)
13. `/about` – About Us
14. `/contact` – Contact Us (editable phone, email, WhatsApp, office address, Google Maps embed, inquiry form)
15. `/auth` – Login & Registration
16. `/privacy-policy` – Privacy Policy
17. `/terms` – Terms & Conditions
18. `/cancellation-policy` – Cancellation & Refund Policy

## Running Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### Environment Variables
Copy `.env.example` to `.env` to configure:
- `JWT_SECRET`
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` (default dev seed: `admin@logintravel.example` / `Admin@2026!`; demo customer: `traveler@logintravel.example` / `Travel@2026!`)
- `AMADEUS_CLIENT_ID` / `AMADEUS_CLIENT_SECRET` for live flight GDS search
- `STRIPE_SECRET_KEY` / `PAYFAST_MERCHANT_ID` for live gateway processing
- `RESEND_API_KEY` for booking confirmation emails
- PostgreSQL / Supabase schema is available in `supabase/schema.sql`.
