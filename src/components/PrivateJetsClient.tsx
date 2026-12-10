'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, CheckCircle2, Clock, Shield, Sparkles, Users, Wifi } from 'lucide-react';
import type { FoodItem, PrivateJet } from '@/types/travel';
import { formatPkr } from '@/lib/format';
import { LuxuryFoodSection } from './LuxuryFoodSection';

export function PrivateJetsClient({
  jets,
  foodItems,
}: {
  jets: PrivateJet[];
  foodItems: FoodItem[];
}) {
  const router = useRouter();
  const [departureAirport, setDepartureAirport] = useState('Islamabad International (ISB)');
  const [destinationAirport, setDestinationAirport] = useState('Dubai Al Maktoum VIP (DWC)');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(4);
  const [selectedJetName, setSelectedJetName] = useState(jets[0]?.aircraftName || 'Citation Mustang');
  const [foodPreference, setFoodPreference] = useState('Pakistani & Continental Gourmet Catering');
  const [specialRequirements, setSpecialRequirements] = useState('');

  const selectedJet = jets.find((j) => j.aircraftName === selectedJetName) || jets[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      type: 'private_jet',
      destination: `${departureAirport} → ${destinationAirport}`,
      airline: `Private Jet Charter: ${selectedJet?.category} (${selectedJet?.aircraftName})`,
      passengers: String(passengers),
      food: foodPreference,
      special: specialRequirements,
      price: String(selectedJet?.estimatedHourlyOrTripPkr || 1450000),
    });
    if (departureDate) params.set('travelDate', departureDate);
    if (returnDate) params.set('returnDate', returnDate);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className="bg-[#06101f] text-white min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden border-b border-[#D4AF37]/30">
        <img
          src="/images/jet-exterior.jpg"
          alt="Private Jet Charter"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#0A192F]/90 px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Executive Private Aviation
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            Private Jet Booking System
          </h1>
          <p className="mt-3 max-w-2xl text-slate-200">
            Charter from 5 elite aircraft categories ranging from Citation Mustang Very Light Jets to long-range Gulfstream G450 Heavy Jets with tarmac VIP transfer and bespoke catering.
          </p>

          <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-950/60 p-4 text-xs sm:text-sm text-amber-200 flex items-start gap-3 max-w-3xl">
            <AlertTriangle className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <span>
              <strong>Important Charter Notice:</strong> All displayed prices are <strong>indicative estimates only</strong> until a licensed charter operator confirms aircraft availability, flight routing, landing/overflight permissions, and your final binding quotation.
            </span>
          </div>
        </div>
      </section>

      {/* 5 Aircraft Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 space-y-8">
        {jets.map((jet) => (
          <div
            key={jet.id}
            className={`grid lg:grid-cols-12 overflow-hidden rounded-2xl border bg-[#0A192F] shadow-xl ${
              selectedJetName === jet.aircraftName ? 'border-[#D4AF37]' : 'border-white/15'
            }`}
          >
            <div className="lg:col-span-4 relative min-h-[260px]">
              <img
                src={jet.imageUrl}
                alt={jet.aircraftName}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-bold text-[#0A192F]">
                {jet.category}
              </span>
            </div>

            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <h2 className="font-serif-display text-3xl font-bold text-white">{jet.aircraftName}</h2>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2442] px-3 py-1">
                        <Users className="h-3.5 w-3.5 text-[#D4AF37]" /> Up to {jet.capacity} Passengers
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2442] px-3 py-1">
                        <Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {jet.flightDurationEstimate}
                      </span>
                      {jet.wifiEquipped && (
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-950 border border-emerald-500/40 px-3 py-1 text-emerald-300">
                          <Wifi className="h-3.5 w-3.5" /> Wi-Fi (where equipped)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="block text-[11px] text-slate-400">Indicative Charter Estimate</span>
                    <span className="text-2xl font-extrabold text-[#D4AF37]">
                      {formatPkr(jet.estimatedHourlyOrTripPkr)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-3 text-xs text-slate-300">
                  <div>
                    <h3 className="font-bold text-[#E6C86E] uppercase mb-2">Cabin Facilities</h3>
                    <ul className="space-y-1.5">
                      {jet.cabinFacilities.map((c) => (
                        <li key={c} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-[#E6C86E] uppercase mb-2">Food &amp; Refreshments</h3>
                    <ul className="space-y-1.5">
                      {jet.foodRefreshments.map((f) => (
                        <li key={f} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-[#E6C86E] uppercase mb-2">Available Services</h3>
                    <ul className="space-y-1.5">
                      {jet.availableServices.map((s) => (
                        <li key={s} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  Subject to licensed operator slot &amp; route approval.
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedJetName(jet.aircraftName);
                      document.getElementById('charter-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E] transition cursor-pointer"
                  >
                    Request {jet.aircraftName} Charter
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Private Jet Request Form */}
      <section id="charter-form" className="bg-[#0A192F] border-t border-[#D4AF37]/30 py-14">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#06101f] p-7 sm:p-10 shadow-2xl">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-display text-3xl font-bold text-[#E6C86E]">
                  Submit Private Jet Charter Request
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Configure your route, passengers, preferred aircraft, and catering preferences.
                </p>
              </div>
              <div className="rounded-xl border border-[#D4AF37]/40 bg-[#0A192F] px-4 py-2 text-right">
                <span className="text-[11px] text-slate-400 block">Indicative Estimate</span>
                <span className="text-lg font-extrabold text-[#D4AF37]">
                  {formatPkr(selectedJet?.estimatedHourlyOrTripPkr || 1450000)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Departure Airport</label>
                <input
                  type="text"
                  value={departureAirport}
                  onChange={(e) => setDepartureAirport(e.target.value)}
                  required
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Destination Airport</label>
                <input
                  type="text"
                  value={destinationAirport}
                  onChange={(e) => setDestinationAirport(e.target.value)}
                  required
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Departure Date</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  required
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Return Date (Optional)</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Aircraft</label>
                <select
                  value={selectedJetName}
                  onChange={(e) => setSelectedJetName(e.target.value)}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                >
                  {jets.map((j) => (
                    <option key={j.id} value={j.aircraftName}>
                      {j.category} – {j.aircraftName} (Up to {j.capacity} pax)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Number of Passengers</label>
                <input
                  type="number"
                  min={1}
                  max={selectedJet?.capacity || 14}
                  value={passengers}
                  onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Food Preferences</label>
                <select
                  value={foodPreference}
                  onChange={(e) => setFoodPreference(e.target.value)}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                >
                  <option>Pakistani &amp; Continental Gourmet Catering</option>
                  <option>Executive Breakfast &amp; Fresh Juices</option>
                  <option>International Fine Dining (Lunch / Dinner)</option>
                  <option>Vegetarian Gourmet Menu</option>
                  <option>Light Refreshments, Snacks, Tea &amp; Coffee</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Special Requirements</label>
                <input
                  type="text"
                  value={specialRequirements}
                  onChange={(e) => setSpecialRequirements(e.target.value)}
                  placeholder="Ground tarmac limousine, diplomatic clearance, medical kit..."
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div className="sm:col-span-2 mt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-xs text-slate-300">
                  <Shield className="h-4 w-4 text-[#D4AF37]" />
                  Indicative quote only until licensed operator confirms flight &amp; permissions.
                </p>
                <button
                  type="submit"
                  className="rounded-xl bg-[#D4AF37] px-7 py-3 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition cursor-pointer"
                >
                  Continue to Charter Booking →
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <LuxuryFoodSection items={foodItems} />
    </div>
  );
}
