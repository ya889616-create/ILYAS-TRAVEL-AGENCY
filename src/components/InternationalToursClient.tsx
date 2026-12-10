'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FileCheck2, Globe2, Plane, Search } from 'lucide-react';
import type { Destination } from '@/types/travel';
import { formatPkr } from '@/lib/format';

export function InternationalToursClient({ countries }: { countries: Destination[] }) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [region, setRegion] = useState('All');

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(countries.map((c) => c.region)))],
    [countries]
  );

  const filtered = useMemo(() => {
    return countries.filter((c) => {
      const matchReg = region === 'All' || c.region === region;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.attractions.some((a) => a.toLowerCase().includes(q));
      return matchReg && matchQ;
    });
  }, [countries, region, search]);

  return (
    <div className="bg-[#F4F6F9] min-h-screen pb-16">
      <section className="relative bg-[#0A192F] py-16 text-white overflow-hidden">
        <img
          src="/images/intl-europe.svg"
          alt="International Tours from Pakistan"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#06101f]/80 px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            <Globe2 className="h-3.5 w-3.5" /> 10 Premium Destinations Worldwide
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            International Tours – Departing from Pakistan
          </h1>
          <p className="mt-3 max-w-2xl text-slate-200">
            Fly from Islamabad, Lahore, or Karachi to Europe, North America, the Middle East, Japan, and the Indian Ocean with 5-star hotels, halal-friendly dining, and full visa documentation guidance.
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur-md border border-white/15">
            <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-slate-900">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Switzerland, UK, USA, Maldives, Turkey..."
                className="w-full text-sm focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {regions.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegion(reg)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                    region === reg
                      ? 'bg-[#D4AF37] text-[#0A192F]'
                      : 'bg-[#06101f]/70 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-7 md:grid-cols-2">
          {filtered.map((country) => (
            <div
              key={country.id}
              className="luxury-card flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-56 sm:h-auto sm:w-56 shrink-0 bg-[#0A192F]">
                <img
                  src={country.imageUrl}
                  alt={country.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0A192F]/90 px-3 py-1 text-[11px] font-bold text-[#E6C86E]">
                  {country.region}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">{country.name}</h2>
                    <p className="text-xs font-semibold text-[#B89225]">{country.tagline}</p>
                  </div>
                  <span className="rounded-lg bg-[#F4F6F9] px-2.5 py-1 text-xs font-bold text-[#0A192F] shrink-0">
                    {country.duration}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-slate-600 line-clamp-2">{country.description}</p>

                <div className="mt-3 space-y-1 text-xs text-slate-600">
                  <p className="flex items-center gap-1.5">
                    <Plane className="h-3.5 w-3.5 text-[#B89225]" />
                    <span>Airlines: {country.airlineOptions.slice(0, 3).join(', ')}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <FileCheck2 className="h-3.5 w-3.5 text-[#B89225]" />
                    <span className="line-clamp-1">{country.visaInfo}</span>
                  </p>
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                  <div>
                    <span className="block text-[11px] text-slate-500">Package Starting (PKR)</span>
                    <span className="text-lg font-extrabold text-[#0A192F]">
                      {formatPkr(country.pricePkr)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/international-tours/${country.slug}`}
                      className="rounded-lg border border-[#0A192F] px-3.5 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#0A192F] hover:text-white transition"
                    >
                      Country Guide
                    </Link>
                    <Link
                      href={`/booking?type=international&destination=${encodeURIComponent(country.name)}&price=${country.pricePkr}`}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E]"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
