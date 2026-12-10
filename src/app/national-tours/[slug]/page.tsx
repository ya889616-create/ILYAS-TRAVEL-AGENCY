import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Plane,
  UserCheck,
  Utensils,
} from 'lucide-react';
import { getDestinationBySlug, listDestinations } from '@/lib/repository';
import { formatPkr } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function NationalDestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);

  if (!dest || dest.scope !== 'national') {
    notFound();
  }

  const others = listDestinations({ scope: 'national' })
    .filter((d) => d.slug !== dest.slug)
    .slice(0, 3);

  return (
    <div className="bg-[#F4F6F9] min-h-screen pb-16">
      <section className="relative bg-[#0A192F] text-white py-16 overflow-hidden">
        <img
          src={dest.imageUrl}
          alt={dest.name}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <Link
            href="/national-tours"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#E6C86E] hover:underline mb-4"
          >
            <ArrowLeft className="h-4 w-4" /> Back to National Tours
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-bold text-[#0A192F]">
                {dest.region}, {dest.country}
              </span>
              <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">{dest.name}</h1>
              <p className="mt-2 text-lg text-[#E6C86E] font-medium">{dest.tagline}</p>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#06101f]/90 p-5 backdrop-blur">
              <span className="text-xs text-slate-300 block">Tour Package Price (Starting)</span>
              <p className="text-3xl font-extrabold text-[#D4AF37]">{formatPkr(dest.pricePkr)}</p>
              <p className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {dest.duration}
              </p>
              <Link
                href={`/booking?type=national&destination=${encodeURIComponent(dest.name)}&price=${dest.pricePkr}`}
                className="mt-4 block rounded-xl bg-[#D4AF37] px-6 py-3 text-center text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
              >
                Book {dest.name} Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-3">
              Destination Overview
            </h2>
            <p className="text-slate-700 leading-relaxed">{dest.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {dest.gallery.map((img, i) => (
                <div key={`${img}-${i}`} className="h-40 overflow-hidden rounded-xl bg-[#0A192F]">
                  <img src={img} alt={`${dest.name} gallery ${i + 1}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Attractions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-4 flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#B89225]" /> Famous Attractions &amp; Highlights
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {dest.attractions.map((attr) => (
                <div key={attr} className="flex items-center gap-2.5 rounded-xl bg-[#F4F6F9] p-3 text-sm font-medium text-[#0A192F]">
                  <CheckCircle2 className="h-4 w-4 text-[#B89225] shrink-0" />
                  <span>{attr}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Day-by-Day Itinerary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-5 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#B89225]" /> Sample Tour Itinerary
            </h2>
            <div className="space-y-4">
              {dest.itinerary.map((step) => (
                <div key={step.day} className="border-l-2 border-[#D4AF37] pl-4">
                  <span className="text-xs font-bold text-[#B89225] uppercase">{step.day}</span>
                  <h3 className="font-bold text-[#0A192F]">{step.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{step.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column Logistics */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h3 className="font-serif-display text-xl font-bold text-[#0A192F]">Included Logistics</h3>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Building2 className="h-4 w-4" /> Hotel Options
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {dest.hotelOptions.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Car className="h-4 w-4" /> Available Transport
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {dest.availableTransport.map((tr) => (
                  <li key={tr}>• {tr}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Utensils className="h-4 w-4" /> Food Facilities
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {dest.foodFacilities.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <UserCheck className="h-4 w-4" /> Tour Guide Information
              </p>
              <p className="mt-1 text-sm text-slate-700">{dest.tourGuideInfo}</p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#B89225]">
                <Plane className="h-4 w-4" /> Departure Hubs &amp; Air Access
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Departures from {dest.departureHubs.join(', ')}. {dest.airlineOptions.join(', ')}.
              </p>
            </div>

            <div className="rounded-xl bg-[#F4F6F9] p-3 text-xs text-slate-600">
              <strong className="text-[#0A192F]">Entry &amp; Travel Note:</strong> {dest.visaInfo}
            </div>

            <Link
              href={`/booking?type=national&destination=${encodeURIComponent(dest.name)}&price=${dest.pricePkr}`}
              className="block w-full rounded-xl bg-[#0A192F] py-3 text-center text-sm font-bold text-[#E6C86E] hover:bg-[#0F2442] transition"
            >
              Book Now – {formatPkr(dest.pricePkr)}
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-[#0A192F] mb-3 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#B89225]" /> More Pakistan Destinations
            </h3>
            <div className="space-y-2.5">
              {others.map((o) => (
                <Link
                  key={o.id}
                  href={`/national-tours/${o.slug}`}
                  className="flex items-center justify-between rounded-xl bg-[#F4F6F9] p-3 hover:bg-slate-200/60 transition"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0A192F]">{o.name}</p>
                    <p className="text-xs text-slate-500">{o.duration}</p>
                  </div>
                  <span className="text-xs font-bold text-[#B89225]">{formatPkr(o.pricePkr)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
