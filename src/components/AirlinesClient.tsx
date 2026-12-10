'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Briefcase, Loader2, Plane, Search, Utensils } from 'lucide-react';
import type { Airline, FoodItem } from '@/types/travel';
import type { FlightOfferEstimate } from '@/lib/airline-provider';
import { formatPkr } from '@/lib/format';
import { LuxuryFoodSection } from './LuxuryFoodSection';

export function AirlinesClient({
  airlines,
  foodItems,
}: {
  airlines: Airline[];
  foodItems: FoodItem[];
}) {
  const [origin, setOrigin] = useState('ISB');
  const [destination, setDestination] = useState('DXB');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [adults, setAdults] = useState(1);
  const [cabinClass, setCabinClass] = useState<'ECONOMY' | 'BUSINESS' | 'FIRST'>('ECONOMY');
  const [preferredCode, setPreferredCode] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchMode, setSearchMode] = useState<string>('');
  const [offers, setOffers] = useState<FlightOfferEstimate[] | null>(null);

  const handleFlightSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/flights/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin,
          destination,
          departureDate: departureDate || undefined,
          returnDate: returnDate || undefined,
          adults,
          cabinClass,
          preferredAirlineCode: preferredCode || undefined,
        }),
      });
      const data = (await res.json()) as {
        mode?: string;
        offers?: FlightOfferEstimate[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Flight search failed.');
      } else {
        setSearchMode(data.mode || '');
        setOffers(data.offers || []);
      }
    } catch {
      setError('Unable to reach flight availability service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F4F6F9] min-h-screen">
      {/* Banner */}
      <section className="bg-[#0A192F] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#06101f] px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            <Plane className="h-3.5 w-3.5" /> Authorized International &amp; Domestic Ticketing
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            International Airline Partners
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Explore authentic airline cabin classes, baggage allowances, and halal dining options across our 7 featured carriers departing Pakistan.
          </p>

          {/* Live GDS / Estimate Search */}
          <form
            onSubmit={handleFlightSearch}
            className="mt-8 rounded-2xl border border-[#D4AF37]/40 bg-[#06101f] p-5 shadow-xl"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Origin Airport</label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="ISB">Islamabad (ISB)</option>
                  <option value="LHE">Lahore (LHE)</option>
                  <option value="KHI">Karachi (KHI)</option>
                  <option value="PEW">Peshawar (PEW)</option>
                  <option value="SKT">Sialkot (SKT)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Destination Code</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="DXB">Dubai (DXB)</option>
                  <option value="DOH">Doha (DOH)</option>
                  <option value="JED">Jeddah (JED)</option>
                  <option value="IST">Istanbul (IST)</option>
                  <option value="LHR">London (LHR)</option>
                  <option value="ZRH">Zurich (ZRH)</option>
                  <option value="CDG">Paris (CDG)</option>
                  <option value="JFK">New York (JFK)</option>
                  <option value="NRT">Tokyo (NRT)</option>
                  <option value="MLE">Malé Maldives (MLE)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Departure Date</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Return Date</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Cabin &amp; Passengers</label>
                <div className="flex gap-1.5">
                  <select
                    value={cabinClass}
                    onChange={(e) => setCabinClass(e.target.value as 'ECONOMY' | 'BUSINESS' | 'FIRST')}
                    className="w-full rounded-xl bg-white px-2 py-2.5 text-xs text-slate-900"
                  >
                    <option value="ECONOMY">Economy</option>
                    <option value="BUSINESS">Business</option>
                    <option value="FIRST">First</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                    className="w-16 rounded-xl bg-white px-2 py-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition cursor-pointer disabled:opacity-60"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  <span>Check Fares</span>
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>
                  Supports live Amadeus GDS API when configured; otherwise displays clearly labeled indicative estimates. We never issue fake confirmed PNRs.
                </span>
              </div>
              <select
                value={preferredCode}
                onChange={(e) => setPreferredCode(e.target.value)}
                className="rounded-lg bg-[#0F2442] border border-white/15 px-2.5 py-1 text-xs text-white"
              >
                <option value="">All 7 Partner Airlines</option>
                {airlines.map((a) => (
                  <option key={a.id} value={a.code}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </form>

          {error && (
            <div className="mt-4 rounded-xl bg-red-950/60 border border-red-400/50 p-3 text-sm text-red-200">
              {error}
            </div>
          )}

          {offers && (
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#0F2442] p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-[#E6C86E]">
                  {searchMode === 'live_gds' ? 'Live GDS Flight Offers' : 'Indicative Airline Fare Estimates'}
                </h2>
                <span className="text-xs text-slate-300">
                  {origin} → {destination} ({adults} Adult{adults > 1 ? 's' : ''}, {cabinClass})
                </span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className="flex items-center justify-between rounded-xl bg-[#06101f] p-4 border border-white/10"
                  >
                    <div>
                      <p className="font-bold text-white">{offer.airlineName}</p>
                      <p className="text-xs text-slate-300">
                        {offer.stopsSummary} • {offer.providerLabel}
                      </p>
                      <p className="text-[11px] text-amber-300 mt-1">{offer.disclaimer}</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="text-lg font-extrabold text-[#D4AF37]">
                        {formatPkr(offer.estimatedTotalPkr)}
                      </p>
                      <Link
                        href={`/booking?type=airline&destination=${encodeURIComponent(`${origin} to ${destination}`)}&airline=${encodeURIComponent(`${offer.airlineName} (${offer.cabinClass})`)}&passengers=${adults}&price=${offer.estimatedTotalPkr}`}
                        className="mt-2 inline-block rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-bold text-[#0A192F]"
                      >
                        Request Ticket
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Airline Directory Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {airlines.map((airline) => (
            <div
              key={airline.id}
              className="luxury-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-14 w-20 items-center justify-center rounded-xl text-white font-extrabold text-xs tracking-wider text-center px-2 shadow"
                    style={{ backgroundColor: airline.accentColor }}
                  >
                    {airline.logoText}
                  </div>
                  <div>
                    <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
                      {airline.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      IATA Code: <strong>{airline.code}</strong> • {airline.country}
                    </p>
                  </div>
                </div>
                <span className="rounded-lg bg-[#F4F6F9] px-3 py-1.5 text-xs font-bold text-[#0A192F]">
                  Est. {formatPkr(airline.baseEstimatePkr)}+
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-700 flex-1">
                <div>
                  <strong className="text-xs uppercase tracking-wider text-[#B89225]">Destination Coverage</strong>
                  <p className="mt-0.5">{airline.coverage.join(', ')}</p>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F4F6F9] p-3">
                    <span className="block text-xs font-bold text-[#0A192F]">Economy Class</span>
                    <p className="text-xs text-slate-600 mt-1">{airline.economyClass}</p>
                  </div>
                  <div className="rounded-xl bg-[#F4F6F9] p-3">
                    <span className="block text-xs font-bold text-[#0A192F]">Business Class</span>
                    <p className="text-xs text-slate-600 mt-1">{airline.businessClass}</p>
                  </div>
                </div>

                {airline.firstClass && (
                  <div className="rounded-xl border border-[#D4AF37]/40 bg-amber-50/70 p-3">
                    <span className="block text-xs font-bold text-[#0A192F]">First Class (Select Routes)</span>
                    <p className="text-xs text-slate-700 mt-1">{airline.firstClass}</p>
                  </div>
                )}

                <div className="grid gap-2 sm:grid-cols-2 text-xs">
                  <p className="flex items-start gap-2">
                    <Briefcase className="h-4 w-4 text-[#B89225] shrink-0 mt-0.5" />
                    <span><strong>Baggage:</strong> {airline.baggageInfo}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Utensils className="h-4 w-4 text-[#B89225] shrink-0 mt-0.5" />
                    <span><strong>Meals:</strong> {airline.mealInfo}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-slate-500">{airline.estimatedFareRangePkr}</p>
                <Link
                  href={`/booking?type=airline&airline=${encodeURIComponent(airline.name)}&price=${airline.baseEstimatePkr}`}
                  className="rounded-xl bg-[#0A192F] px-5 py-2.5 text-xs font-bold text-[#E6C86E] hover:bg-[#0F2442] shrink-0"
                >
                  Request Booking
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LuxuryFoodSection items={foodItems} />
    </div>
  );
}
