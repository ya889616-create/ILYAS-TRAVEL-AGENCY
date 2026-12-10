'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Globe2,
  MapPin,
  Plane,
  Search,
  Shield,
  Sparkles,
} from 'lucide-react';
import type {
  Airline,
  Destination,
  FoodItem,
  Hotel,
  PrivateJet,
  TourPackage,
  Vehicle,
} from '@/types/travel';
import { useApp } from './AppProvider';
import { formatPkr } from '@/lib/format';
import { LuxuryFoodSection } from './LuxuryFoodSection';

interface HomeClientProps {
  national: Destination[];
  international: Destination[];
  packages: TourPackage[];
  jets: PrivateJet[];
  airlines: Airline[];
  hotels: Hotel[];
  vehicles: Vehicle[];
  foodItems: FoodItem[];
}

export function HomeClient({
  national,
  international,
  packages,
  jets,
  airlines,
  hotels,
  vehicles,
  foodItems,
}: HomeClientProps) {
  const { t } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      router.push('/international-tours');
      return;
    }
    const isNationalMatch = national.some((d) => d.name.toLowerCase().includes(q.toLowerCase()));
    if (isNationalMatch) {
      router.push(`/national-tours?q=${encodeURIComponent(q)}`);
    } else {
      router.push(`/international-tours?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[620px] flex items-center bg-[#06101f] text-white overflow-hidden">
        <img
          src="/images/hero-luxury.jpg"
          alt="ILYAS TRAVEL AGENCY Luxury Global Travel"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06101f] via-[#0A192F]/85 to-[#0A192F]/45" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 w-full">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0A192F]/80 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-[#E6C86E] uppercase backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {t.hero.badge}
            </span>

            <h1 className="mt-5 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              {t.hero.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              {t.hero.subtitle}
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-8 flex flex-col sm:flex-row gap-2 rounded-2xl border border-[#D4AF37]/40 bg-white/10 p-2 backdrop-blur-md max-w-2xl"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="h-5 w-5 text-[#D4AF37] shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-slate-300 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition cursor-pointer"
              >
                {t.hero.searchButton}
              </button>
            </form>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/national-tours"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition shadow-lg"
              >
                <Compass className="h-4 w-4" />
                <span>{t.nav.national}</span>
              </Link>
              <Link
                href="/international-tours"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition backdrop-blur"
              >
                <Globe2 className="h-4 w-4 text-[#D4AF37]" />
                <span>{t.nav.international}</span>
              </Link>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37] bg-[#0A192F]/80 px-6 py-3.5 text-sm font-bold text-[#E6C86E] hover:bg-[#D4AF37] hover:text-[#0A192F] transition"
              >
                <span>{t.hero.ctaBook}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE PILLARS */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: MapPin, label: '15 Pakistan Tours', href: '/national-tours' },
            { icon: Globe2, label: '10 Global Countries', href: '/international-tours' },
            { icon: Plane, label: '7 Global Airlines', href: '/airlines' },
            { icon: Award, label: '5 Private Jet Tiers', href: '/private-jets' },
            { icon: Building2, label: '5-Star Hotels', href: '/hotels' },
            { icon: Car, label: 'Pakistan Transport', href: '/national-tours#transport' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F4F6F9] p-3.5 hover:border-[#D4AF37] hover:bg-white transition"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A192F] text-[#D4AF37] shrink-0">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#0A192F]">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* NATIONAL TOURS PREVIEW */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#B89225] uppercase">
                Explore Pakistan
              </span>
              <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
                {t.sections.nationalTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">{t.sections.nationalSub}</p>
            </div>
            <Link
              href="/national-tours"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0A192F] px-5 py-2.5 text-sm font-bold text-[#E6C86E] hover:bg-[#0F2442] transition shrink-0"
            >
              <span>View All 15 Destinations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {national.slice(0, 6).map((dest) => (
              <div
                key={dest.id}
                className="luxury-card flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative h-56 overflow-hidden bg-[#0A192F]">
                  <img
                    src={dest.imageUrl}
                    alt={dest.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0A192F]/85 px-3 py-1 text-xs font-semibold text-[#E6C86E]">
                    {dest.region}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-lg bg-white/95 px-3 py-1 text-xs font-bold text-[#0A192F] shadow">
                    {dest.duration}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif-display text-2xl font-bold text-[#0A192F]">{dest.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#B89225]">{dest.tagline}</p>
                  <p className="mt-2.5 text-sm text-slate-600 line-clamp-2">{dest.description}</p>
                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100">
                    <div>
                      <span className="block text-[11px] text-slate-500">{t.sections.startingFrom}</span>
                      <span className="text-lg font-extrabold text-[#0A192F]">
                        {formatPkr(dest.pricePkr)}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/national-tours/${dest.slug}`}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#0A192F] transition"
                      >
                        {t.sections.viewDetails}
                      </Link>
                      <Link
                        href={`/booking?type=national&destination=${encodeURIComponent(dest.name)}&price=${dest.pricePkr}`}
                        className="rounded-lg bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
                      >
                        {t.sections.bookNow}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL TOURS (10 COUNTRIES) */}
      <section className="bg-[#0A192F] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                Departing from Pakistan
              </span>
              <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-bold text-white">
                {t.sections.intlTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-slate-300">{t.sections.intlSub}</p>
            </div>
            <Link
              href="/international-tours"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition shrink-0"
            >
              <span>Explore All 10 Countries</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {international.map((country) => (
              <Link
                key={country.id}
                href={`/international-tours/${country.slug}`}
                className="luxury-card group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0F2442]"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={country.imageUrl}
                    alt={country.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06101f] via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#06101f]/80 px-2.5 py-0.5 text-[10px] font-bold text-[#E6C86E]">
                    {country.region}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-[#E6C86E] transition">
                    {country.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">{country.duration}</p>
                  <p className="mt-2 text-sm font-bold text-[#D4AF37]">{formatPkr(country.pricePkr)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3 INTERNATIONAL TOUR PACKAGES */}
      <section className="py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-[#B89225] uppercase">
              All-Inclusive Land Luxury
            </span>
            <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
              {t.sections.packagesTitle}
            </h2>
            <p className="mt-2 text-slate-600">{t.sections.packagesSub}</p>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`luxury-card flex flex-col rounded-2xl p-7 ${
                  idx === 2
                    ? 'bg-[#0A192F] text-white border-2 border-[#D4AF37] shadow-2xl'
                    : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold tracking-wider ${
                      idx === 2 ? 'bg-[#D4AF37] text-[#0A192F]' : 'bg-[#0A192F] text-[#E6C86E]'
                    }`}
                  >
                    {pkg.code}
                  </span>
                  <span className={`text-xs font-semibold ${idx === 2 ? 'text-slate-300' : 'text-slate-500'}`}>
                    {pkg.mealsPerDay} Meals/Day • {pkg.tourHoursPerDay} Hrs/Day
                  </span>
                </div>

                <h3 className="mt-4 font-serif-display text-2xl font-bold">{pkg.name}</h3>
                <p className={`mt-2 text-sm ${idx === 2 ? 'text-slate-300' : 'text-slate-600'}`}>
                  {pkg.description}
                </p>

                <div className="my-6 border-y border-current/15 py-4">
                  <span className={`text-xs uppercase tracking-wider ${idx === 2 ? 'text-[#E6C86E]' : 'text-slate-500'}`}>
                    Configurable Starting Price (Per Person)
                  </span>
                  <p className={`mt-1 text-3xl font-extrabold ${idx === 2 ? 'text-[#D4AF37]' : 'text-[#0A192F]'}`}>
                    {formatPkr(pkg.startingPricePkr)}
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm flex-1">
                  {pkg.features.slice(0, 7).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex gap-3">
                  <Link
                    href="/packages"
                    className={`flex-1 rounded-xl px-4 py-3 text-center text-xs font-bold transition ${
                      idx === 2
                        ? 'border border-white/25 text-white hover:bg-white/10'
                        : 'border border-slate-300 text-[#0A192F] hover:border-[#0A192F]'
                    }`}
                  >
                    Full Itinerary
                  </Link>
                  <Link
                    href={`/booking?type=package&package=${encodeURIComponent(`${pkg.code}: ${pkg.name}`)}&price=${pkg.startingPricePkr}`}
                    className="flex-1 rounded-xl bg-[#D4AF37] px-4 py-3 text-center text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
                  >
                    {t.sections.bookNow}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            Note: Starting package prices are configurable starting estimates and exclude international airfare, visa fees, and applicable government taxes unless confirmed in your final quotation.
          </p>
        </div>
      </section>

      {/* PRIVATE JETS & AIRLINES */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-2 items-center">
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 shadow-xl">
            <img
              src="/images/jet-cabin.jpg"
              alt="Private Jet Charter Cabin"
              className="h-80 w-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-bold tracking-widest text-[#B89225] uppercase">
              Aviation & Executive Charters
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
              {t.sections.jetsTitle} &amp; Global Airlines
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Reserve commercial flights with {airlines.length} premier carriers (Qatar Airways, PIA, Emirates, Etihad, Turkish Airlines, Saudia, British Airways) or request a bespoke charter across {jets.length} private jet categories from Citation Mustang to Gulfstream G450.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {jets.slice(0, 4).map((jet) => (
                <div key={jet.id} className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-3.5">
                  <p className="text-xs font-bold text-[#B89225]">{jet.category}</p>
                  <p className="font-bold text-[#0A192F]">{jet.aircraftName}</p>
                  <p className="text-xs text-slate-500">Up to {jet.capacity} passengers</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/private-jets"
                className="rounded-xl bg-[#0A192F] px-5 py-3 text-sm font-bold text-[#E6C86E] hover:bg-[#0F2442] transition"
              >
                Explore Private Jets
              </Link>
              <Link
                href="/airlines"
                className="rounded-xl border border-[#0A192F] px-5 py-3 text-sm font-bold text-[#0A192F] hover:bg-[#0A192F] hover:text-white transition"
              >
                Search Airlines
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LUXURY FLIGHT FOOD & HOSPITALITY */}
      <LuxuryFoodSection items={foodItems} />

      {/* HOTELS & TRANSPORT SUMMARY */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6F9] p-7">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="h-6 w-6 text-[#B89225]" />
              <h3 className="font-serif-display text-2xl font-bold text-[#0A192F]">{t.sections.hotelsTitle}</h3>
            </div>
            <p className="text-sm text-slate-600 mb-5">
              Choose from {hotels.length} partner luxury properties across Pakistan, Switzerland, UAE, Turkey, and the UK featuring Standard, Deluxe, Luxury, and Family rooms with 24/7 concierge and breakfast.
            </p>
            <Link
              href="/hotels"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-2.5 text-xs font-bold text-[#E6C86E]"
            >
              <span>Browse Hotels & Rooms</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F4F6F9] p-7">
            <div className="flex items-center gap-3 mb-4">
              <Car className="h-6 w-6 text-[#B89225]" />
              <h3 className="font-serif-display text-2xl font-bold text-[#0A192F]">Pakistan Transport Fleet</h3>
            </div>
            <p className="text-sm text-slate-600 mb-5">
              Book from {vehicles.length} chauffeur-driven AC vehicles across Small Sedans (PKR 25k–30k/day), Coaster/Bus (PKR 35k–45k/day), and Hiace/Grand Cabin (PKR 60k–65k/day).
            </p>
            <Link
              href="/national-tours#transport"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#0A192F]"
            >
              <span>Reserve Tour Transport</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CONCIERGE BANNER */}
      <section className="bg-[#06101f] py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-3">
            <Shield className="h-4 w-4" />
            Trusted Concierge • Transparent Pricing • Verified Bookings
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold">
            Ready to Plan Your Custom Journey?
          </h2>
          <p className="mt-3 text-slate-300 max-w-2xl mx-auto">
            Configure your national or international itinerary, select your hotel, vehicle, airline or private jet, and submit a booking request in minutes.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
            >
              <Calendar className="h-4 w-4" />
              <span>Start Booking Request</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition"
            >
              <span>Speak With Our Travel Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
