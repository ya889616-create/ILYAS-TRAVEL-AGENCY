'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Car, Check, MapPin, Search, Snowflake, Users, UserCheck } from 'lucide-react';
import type { Destination, Vehicle, VehicleCategory } from '@/types/travel';
import { formatPkr } from '@/lib/format';

export function NationalToursClient({
  destinations,
  vehicles,
}: {
  destinations: Destination[];
  vehicles: Vehicle[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [regionFilter, setRegionFilter] = useState('All');
  const [vehicleCat, setVehicleCat] = useState<'All' | VehicleCategory>('All');

  // Interactive Transport Booking Estimator
  const [selectedVehicleId, setSelectedVehicleId] = useState<number>(vehicles[0]?.id || 0);
  const [transportDest, setTransportDest] = useState<string>(destinations[0]?.name || 'Hunza Valley');
  const [pickupLocation, setPickupLocation] = useState('Islamabad');
  const [travelDate, setTravelDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(4);

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(destinations.map((d) => d.region)))],
    [destinations]
  );

  const filteredDestinations = useMemo(() => {
    return destinations.filter((d) => {
      const matchRegion = regionFilter === 'All' || d.region === regionFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q);
      return matchRegion && matchSearch;
    });
  }, [destinations, regionFilter, search]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => vehicleCat === 'All' || v.category === vehicleCat);
  }, [vehicles, vehicleCat]);

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  const rentalDays = useMemo(() => {
    if (!travelDate || !returnDate) return 3;
    const start = new Date(travelDate).getTime();
    const end = new Date(returnDate).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 1;
    return Math.max(1, Math.ceil((end - start) / 86400000) + 1);
  }, [travelDate, returnDate]);

  const estimatedTransportTotal = (selectedVehicle?.pricePerDayPkr || 25000) * rentalDays;

  const handleBookTransport = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      type: 'transport',
      destination: transportDest,
      transport: `${selectedVehicle?.name || 'Vehicle'} (${selectedVehicle?.category || ''}) - Pickup: ${pickupLocation}`,
      passengers: String(passengers),
      price: String(estimatedTransportTotal),
    });
    if (travelDate) params.set('travelDate', travelDate);
    if (returnDate) params.set('returnDate', returnDate);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className="bg-[#F4F6F9] min-h-screen">
      {/* Header Banner */}
      <section className="relative bg-[#0A192F] py-16 text-white overflow-hidden">
        <img
          src="/images/pakistan-hunza.jpg"
          alt="Explore Pakistan National Tours"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <span className="inline-block rounded-full border border-[#D4AF37]/50 bg-[#06101f]/80 px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            Explore Pakistan • 15 Signature Destinations
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            National Tours Across Pakistan
          </h1>
          <p className="mt-3 max-w-2xl text-slate-200">
            Curated journeys through Gilgit-Baltistan, Khyber Pakhtunkhwa, Kashmir, Punjab, Sindh, and Balochistan with verified mountain guides, luxury hotels, and private AC transport.
          </p>

          {/* Search & Region Filter */}
          <div className="mt-8 flex flex-col md:flex-row gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur-md border border-white/15">
            <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-slate-900">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Hunza, Skardu, Swat, Gwadar, Deosai..."
                className="w-full text-sm focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {regions.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                    regionFilter === region
                      ? 'bg-[#D4AF37] text-[#0A192F]'
                      : 'bg-[#06101f]/70 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-600">
            Showing <span className="text-[#0A192F] font-bold">{filteredDestinations.length}</span> of {destinations.length} destinations
          </p>
          <a href="#transport" className="text-xs font-bold text-[#B89225] hover:underline">
            Jump to Pakistan Transport Booking ↓
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              className="luxury-card flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-56 overflow-hidden bg-[#0A192F]">
                <img src={dest.imageUrl} alt={dest.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#0A192F]/90 px-3 py-1 text-xs font-semibold text-[#E6C86E]">
                  {dest.region}
                </span>
                <span className="absolute right-3 bottom-3 rounded-lg bg-white/95 px-3 py-1 text-xs font-bold text-[#0A192F]">
                  {dest.duration}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">{dest.name}</h2>
                <p className="mt-1 text-xs font-semibold text-[#B89225]">{dest.tagline}</p>
                <p className="mt-2.5 text-sm text-slate-600 line-clamp-3">{dest.description}</p>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <p><strong className="text-[#0A192F]">Hotels:</strong> {dest.hotelOptions.slice(0, 2).join(', ')}</p>
                  <p><strong className="text-[#0A192F]">Transport:</strong> {dest.availableTransport.slice(0, 2).join(', ')}</p>
                  <p><strong className="text-[#0A192F]">Dining:</strong> {dest.foodFacilities[0]}</p>
                </div>

                <div className="mt-auto pt-5 flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] text-slate-500">Package Price</span>
                    <span className="text-lg font-extrabold text-[#0A192F]">{formatPkr(dest.pricePkr)}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/national-tours/${dest.slug}`}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#0A192F]"
                    >
                      Details
                    </Link>
                    <Link
                      href={`/booking?type=national&destination=${encodeURIComponent(dest.name)}&price=${dest.pricePkr}`}
                      className="rounded-lg bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E]"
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

      {/* PAKISTAN TRANSPORT BOOKING SYSTEM */}
      <section id="transport" className="bg-white border-t border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-3 py-1 text-xs font-bold text-[#D4AF37] uppercase">
                <Car className="h-3.5 w-3.5" />
                Pakistan Transport Booking System
              </span>
              <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
                Chauffeur-Driven Tour Vehicles
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Select from Small Sedans (PKR 25,000–30,000/day), Coaster / Bus (PKR 35,000–45,000/day), or Hiace / Grand Cabin (PKR 60,000–65,000/day). All rental rates are dynamically managed by our admin desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Small Vehicles', 'Coaster / Bus', 'Hiace / Grand Cabin'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVehicleCat(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    vehicleCat === cat
                      ? 'bg-[#0A192F] text-[#E6C86E]'
                      : 'bg-[#F4F6F9] text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            {filteredVehicles.map((v) => (
              <div
                key={v.id}
                className={`luxury-card overflow-hidden rounded-2xl border bg-white ${
                  selectedVehicleId === v.id ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40' : 'border-slate-200'
                }`}
              >
                <div className="relative h-44 bg-[#0A192F]">
                  <img src={v.imageUrl} alt={v.name} className="h-full w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0A192F]/90 px-3 py-1 text-[11px] font-bold text-[#E6C86E]">
                    {v.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-lg text-[#0A192F]">{v.name}</h3>
                      <p className="text-xs text-slate-500">{v.model}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-extrabold text-[#0A192F]">
                        {formatPkr(v.pricePerDayPkr)}
                      </span>
                      <span className="block text-[10px] text-slate-500">per day</span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F6F9] px-2.5 py-1 font-medium text-slate-700">
                      <Users className="h-3.5 w-3.5 text-[#B89225]" /> {v.capacity} Seats
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F6F9] px-2.5 py-1 font-medium text-slate-700">
                      <Snowflake className="h-3.5 w-3.5 text-[#B89225]" /> {v.acAvailable ? 'AC Equipped' : 'Non-AC'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F6F9] px-2.5 py-1 font-medium text-slate-700">
                      <UserCheck className="h-3.5 w-3.5 text-[#B89225]" /> {v.driverAvailable ? 'Driver Included' : 'Self-Drive'}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-slate-500">
                    <strong>Availability:</strong> {v.availableDates}
                  </p>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedVehicleId(v.id)}
                      className="flex-1 rounded-xl border border-[#0A192F] px-3 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#0A192F] hover:text-white transition cursor-pointer"
                    >
                      {selectedVehicleId === v.id ? 'Selected ✓' : 'Select Vehicle'}
                    </button>
                    <Link
                      href={`/booking?type=transport&destination=${encodeURIComponent(transportDest)}&transport=${encodeURIComponent(v.name)}&price=${v.pricePerDayPkr * 3}`}
                      className="rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E]"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Transport Reservation Form */}
          <form
            onSubmit={handleBookTransport}
            className="rounded-2xl border border-[#D4AF37]/40 bg-[#0A192F] p-6 sm:p-8 text-white shadow-xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#E6C86E]">
                  Configure Vehicle Rental &amp; Chauffeur Request
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Calculate multi-day transport estimate and proceed directly to booking confirmation.
                </p>
              </div>
              <div className="rounded-xl bg-[#06101f] border border-[#D4AF37]/40 px-4 py-2.5 text-right">
                <span className="block text-[11px] text-slate-400">
                  Estimated ({rentalDays} day{rentalDays > 1 ? 's' : ''})
                </span>
                <span className="text-xl font-extrabold text-[#D4AF37]">
                  {formatPkr(estimatedTransportTotal)}
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Select Vehicle</label>
                <select
                  value={selectedVehicleId}
                  onChange={(e) => setSelectedVehicleId(Number(e.target.value))}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.category}) – {formatPkr(v.pricePerDayPkr)}/day
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tour Destination</label>
                <select
                  value={transportDest}
                  onChange={(e) => setTransportDest(e.target.value)}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} ({d.region})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Pickup City / Location</label>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="Islamabad / Lahore / Karachi"
                  required
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Departure Date</label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Return Date</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Number of Passengers</label>
                <input
                  type="number"
                  min={1}
                  max={45}
                  value={passengers}
                  onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Check className="h-4 w-4 text-[#D4AF37]" />
                <span>Includes experienced licensed chauffeur &amp; mountain-ready AC vehicle inspection.</span>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition cursor-pointer"
              >
                Proceed to Vehicle Booking →
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
