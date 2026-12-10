import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Globe2,
  Plane,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { getDestinationBySlug, listDestinations, listTourPackages } from '@/lib/repository';
import { formatPkr } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function CountryDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getDestinationBySlug(slug);

  if (!country || country.scope !== 'international') {
    notFound();
  }

  const packages = listTourPackages();
  const otherCountries = listDestinations({ scope: 'international' })
    .filter((c) => c.slug !== country.slug)
    .slice(0, 4);

  return (
    <div className="bg-[#F4F6F9] min-h-screen pb-16">
      <section className="relative bg-[#0A192F] text-white py-16 overflow-hidden">
        <img
          src={country.imageUrl}
          alt={country.name}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <Link
            href="/international-tours"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#E6C86E] hover:underline mb-4"
          >
            <ArrowLeft className="h-4 w-4" /> Back to International Tours
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-bold text-[#0A192F]">
                {country.region} • Departing from Pakistan
              </span>
              <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">{country.name}</h1>
              <p className="mt-2 text-lg text-[#E6C86E] font-medium">{country.tagline}</p>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#06101f]/90 p-5 backdrop-blur">
              <span className="text-xs text-slate-300 block">Starting Package Price</span>
              <p className="text-3xl font-extrabold text-[#D4AF37]">{formatPkr(country.pricePkr)}</p>
              <p className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {country.duration}
              </p>
              <Link
                href={`/booking?type=international&destination=${encodeURIComponent(country.name)}&price=${country.pricePkr}`}
                className="mt-4 block rounded-xl bg-[#D4AF37] px-6 py-3 text-center text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
              >
                Book {country.name} Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Country Introduction & Gallery */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-3">
              Country Introduction
            </h2>
            <p className="text-slate-700 leading-relaxed">{country.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {country.gallery.map((img, i) => (
                <div key={`${img}-${i}`} className="h-44 overflow-hidden rounded-xl bg-[#0A192F]">
                  <img src={img} alt={`${country.name} gallery ${i + 1}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Famous Tourist Attractions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-4 flex items-center gap-2">
              <Globe2 className="h-5 w-5 text-[#B89225]" /> Famous Tourist Attractions
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {country.attractions.map((a) => (
                <div key={a} className="flex items-center gap-2.5 rounded-xl bg-[#F4F6F9] p-3.5 text-sm font-semibold text-[#0A192F]">
                  <CheckCircle2 className="h-4 w-4 text-[#B89225] shrink-0" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tour Itinerary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-5 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#B89225]" /> Curated Tour Itinerary
            </h2>
            <div className="space-y-4">
              {country.itinerary.map((step) => (
                <div key={step.day} className="border-l-2 border-[#D4AF37] pl-4">
                  <span className="text-xs font-bold text-[#B89225] uppercase">{step.day}</span>
                  <h3 className="font-bold text-[#0A192F]">{step.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{step.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Available International Packages */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-4">
              Available Tour Packages for {country.name}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {packages.map((pkg) => (
                <div key={pkg.id} className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-4 flex flex-col">
                  <span className="text-[11px] font-bold text-[#B89225]">{pkg.code}</span>
                  <h3 className="font-bold text-sm text-[#0A192F] mt-1">{pkg.name}</h3>
                  <p className="text-lg font-extrabold text-[#0A192F] mt-2">{formatPkr(pkg.startingPricePkr)}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {pkg.mealsPerDay} meals/day • {pkg.tourHoursPerDay} hrs touring
                  </p>
                  <Link
                    href={`/booking?type=international&destination=${encodeURIComponent(country.name)}&package=${encodeURIComponent(`${pkg.code}: ${pkg.name}`)}&price=${pkg.startingPricePkr}`}
                    className="mt-4 rounded-lg bg-[#0A192F] py-2 text-center text-xs font-bold text-[#E6C86E] hover:bg-[#0F2442]"
                  >
                    Select Package
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Visa, Airlines, Hotels, Food */}
        <div className="space-y-5">
          <div className="rounded-2xl border-2 border-[#D4AF37]/40 bg-white p-6 shadow-sm space-y-4">
            <h3 className="font-serif-display text-xl font-bold text-[#0A192F] flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#B89225]" /> Visa &amp; Travel From Pakistan
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">{country.visaInfo}</p>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
              <strong className="flex items-center gap-1 mb-1">
                <ShieldCheck className="h-4 w-4" /> Pakistan Departure Hubs
              </strong>
              {country.departureHubs.join(' • ')}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Building2 className="h-4 w-4" /> Hotel Accommodations
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {country.hotelOptions.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Plane className="h-4 w-4" /> Airline Options
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {country.airlineOptions.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Utensils className="h-4 w-4" /> Food Arrangements
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {country.foodFacilities.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>

            <Link
              href={`/booking?type=international&destination=${encodeURIComponent(country.name)}&price=${country.pricePkr}`}
              className="block w-full rounded-xl bg-[#D4AF37] py-3 text-center text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
            >
              Book {country.name} Now
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-[#0A192F] mb-3">Other Premium Countries</h3>
            <div className="space-y-2">
              {otherCountries.map((c) => (
                <Link
                  key={c.id}
                  href={`/international-tours/${c.slug}`}
                  className="flex items-center justify-between rounded-xl bg-[#F4F6F9] p-3 hover:bg-slate-200/70 transition"
                >
                  <span className="text-sm font-bold text-[#0A192F]">{c.name}</span>
                  <span className="text-xs font-bold text-[#B89225]">{formatPkr(c.pricePkr)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
