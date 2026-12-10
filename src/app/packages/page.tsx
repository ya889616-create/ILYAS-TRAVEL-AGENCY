import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Clock, Coffee, Compass, ShieldCheck, XCircle } from 'lucide-react';
import { listFoodItems, listTourPackages } from '@/lib/repository';
import { formatPkr } from '@/lib/format';
import { LuxuryFoodSection } from '@/components/LuxuryFoodSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'International Tour Packages (10, 20 & 27 Days) | ILYAS TRAVEL AGENCY',
  description:
    'Compare Package A (10 Days Premium), Package B (20 Days Luxury), and Package C (27 Days Royal Luxury) with flexible daily schedules and transparent exclusions.',
};

export default function TourPackagesPage() {
  const packages = listTourPackages();
  const foodItems = listFoodItems();

  return (
    <div className="bg-[#F4F6F9] min-h-screen">
      <section className="bg-[#0A192F] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-block rounded-full border border-[#D4AF37]/50 bg-[#06101f] px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            Flexible Luxury Expeditions
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            International Tour Packages
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Choose from three signature multi-day luxury frameworks. On every tour day, guests remain free to participate in scheduled guided sightseeing or relax privately at their luxury hotel.
          </p>

          <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-950/60 p-4 text-xs sm:text-sm text-amber-200 flex items-start gap-3 max-w-4xl">
            <AlertCircle className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <span>
              <strong>Transparent Pricing Policy:</strong> Listed prices are configurable starting land-package rates per person (editable by agency administration) and are <strong>not guaranteed final quotations</strong>. International flights, embassy visa fees, taxes, and optional upgrades are itemized transparently prior to payment.
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 space-y-10">
        {packages.map((pkg, idx) => (
          <div
            key={pkg.id}
            className={`overflow-hidden rounded-2xl border shadow-lg ${
              idx === 2
                ? 'border-2 border-[#D4AF37] bg-[#0A192F] text-white'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="p-7 sm:p-10 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-bold tracking-wider ${
                      idx === 2 ? 'bg-[#D4AF37] text-[#0A192F]' : 'bg-[#0A192F] text-[#E6C86E]'
                    }`}
                  >
                    {pkg.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-80">
                    <Clock className="h-4 w-4 text-[#D4AF37]" /> {pkg.durationDays} Days
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-80">
                    <Coffee className="h-4 w-4 text-[#D4AF37]" /> {pkg.mealsPerDay} Meals Daily
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-80">
                    <Compass className="h-4 w-4 text-[#D4AF37]" /> {pkg.tourHoursPerDay} Hrs Daily Service
                  </span>
                </div>

                <div>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-bold">{pkg.name}</h2>
                  <p className={`mt-2 text-sm leading-relaxed ${idx === 2 ? 'text-slate-300' : 'text-slate-600'}`}>
                    {pkg.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-3">
                    Package Inclusions &amp; Hospitality
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2 text-sm">
                    {pkg.features.map((f) => (
                      <div key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-xl p-4 text-xs ${
                    idx === 2 ? 'bg-[#06101f] border border-white/10' : 'bg-rose-50 border border-rose-200 text-rose-950'
                  }`}
                >
                  <p className="font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <XCircle className="h-4 w-4 text-rose-500" /> Transparent Exclusions (Confirmed Before Payment)
                  </p>
                  <ul className="space-y-1">
                    {pkg.exclusions.map((ex) => (
                      <li key={ex}>• {ex}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div
                  className={`rounded-2xl p-6 ${
                    idx === 2 ? 'bg-[#06101f] border border-[#D4AF37]/40' : 'bg-[#F4F6F9] border border-slate-200'
                  }`}
                >
                  <div className="flex items-baseline justify-between border-b border-current/10 pb-4 mb-4">
                    <div>
                      <span className="block text-xs opacity-75">Configurable Starting Price</span>
                      <span className="text-3xl font-extrabold text-[#D4AF37]">
                        {formatPkr(pkg.startingPricePkr)}
                      </span>
                      <span className="block text-[11px] opacity-75">per person</span>
                    </div>
                    <ShieldCheck className="h-8 w-8 text-[#D4AF37]" />
                  </div>

                  <h3 className="text-xs font-bold uppercase tracking-wider mb-3">
                    Daily Itinerary (Sightseeing, Meals, Rest &amp; Optional Time)
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    {pkg.dailyScheduleTemplate.map((slot) => (
                      <div
                        key={slot.time}
                        className={`rounded-lg p-2.5 ${
                          idx === 2 ? 'bg-[#0F2442]' : 'bg-white border border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#D4AF37]">{slot.time}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              slot.optional
                                ? 'bg-amber-500/20 text-amber-400'
                                : 'bg-emerald-500/20 text-emerald-500'
                            }`}
                          >
                            {slot.optional ? 'Optional / Relax at Hotel' : 'Included Meal / Rest'}
                          </span>
                        </div>
                        <p className="mt-1 opacity-90">{slot.activity}</p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/booking?type=package&package=${encodeURIComponent(`${pkg.code}: ${pkg.name}`)}&price=${pkg.startingPricePkr}`}
                    className="mt-6 block w-full rounded-xl bg-[#D4AF37] py-3.5 text-center text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
                  >
                    Book {pkg.code} Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <LuxuryFoodSection items={foodItems} />
    </div>
  );
}
