'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Building2, CheckCircle2, Search, Star, Users } from 'lucide-react';
import type { Hotel } from '@/types/travel';
import { formatPkr } from '@/lib/format';

export function HotelsClient({ hotels }: { hotels: Hotel[] }) {
  const [search, setSearch] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');

  const countries = useMemo(
    () => ['All', ...Array.from(new Set(hotels.map((h) => h.country)))],
    [hotels]
  );

  const filtered = useMemo(() => {
    return hotels.filter((h) => {
      const matchCountry = countryFilter === 'All' || h.country === countryFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.country.toLowerCase().includes(q);
      return matchCountry && matchSearch;
    });
  }, [hotels, countryFilter, search]);

  return (
    <div className="bg-[#F4F6F9] min-h-screen pb-16">
      <section className="bg-[#0A192F] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#06101f] px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            <Building2 className="h-3.5 w-3.5" /> 5-Star Luxury Accommodation
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            Hotel Booking &amp; Executive Suites
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Every partner hotel delivers Standard, Deluxe, Luxury, and Family rooms with air conditioning, free Wi-Fi, daily housekeeping, laundry, restaurant dining, breakfast, room service, 24/7 reception, plush beds, and private bathrooms.
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur border border-white/15">
            <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-slate-900">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hotel name, Islamabad, Hunza, Dubai, London..."
                className="w-full text-sm focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {countries.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCountryFilter(c)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                    countryFilter === c
                      ? 'bg-[#D4AF37] text-[#0A192F]'
                      : 'bg-[#06101f]/70 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 space-y-10">
        {filtered.map((hotel) => (
          <div
            key={hotel.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[280px] bg-[#0A192F]">
                <img
                  src={hotel.imageUrl}
                  alt={hotel.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-[#0A192F]/90 px-3 py-1 text-xs font-bold text-[#D4AF37]">
                  {Array.from({ length: hotel.starRating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-[#D4AF37]" />
                  ))}
                  <span className="ml-1 text-white">{hotel.starRating}-Star</span>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B89225]">
                      {hotel.city}, {hotel.country}
                    </p>
                    <h2 className="font-serif-display text-3xl font-bold text-[#0A192F]">
                      {hotel.name}
                    </h2>
                  </div>
                  <span className="rounded-lg bg-[#F4F6F9] px-3 py-1 text-xs font-semibold text-slate-600">
                    Available: {hotel.availableDates}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{hotel.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {hotel.facilities.map((fac) => (
                    <span
                      key={fac}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F4F6F9] px-3 py-1 text-[11px] font-semibold text-[#0A192F]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#B89225]" />
                      {fac}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Room Types */}
            <div className="border-t border-slate-200 bg-[#F4F6F9] p-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A192F] mb-4">
                Available Room Categories
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {hotel.rooms.map((room) => (
                  <div
                    key={room.type}
                    className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <div className="h-32 bg-[#0A192F]">
                      <img
                        src={room.imageUrl}
                        alt={`${hotel.name} ${room.type} Room`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-[#0A192F]">{room.type} Room</h4>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Users className="h-3 w-3" /> {room.capacity} Guests
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 flex-1">{room.description}</p>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-sm font-extrabold text-[#0A192F]">
                            {formatPkr(room.pricePerNightPkr)}
                          </span>
                          <span className="block text-[10px] text-slate-500">per night</span>
                        </div>
                        <Link
                          href={`/booking?type=hotel&destination=${encodeURIComponent(`${hotel.city}, ${hotel.country}`)}&hotel=${encodeURIComponent(`${hotel.name} – ${room.type} Room`)}&passengers=${room.capacity}&price=${room.pricePerNightPkr * 3}`}
                          className="rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E]"
                        >
                          Book Room
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
