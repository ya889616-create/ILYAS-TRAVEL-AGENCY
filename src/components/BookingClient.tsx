'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  CreditCard,
  FileText,
  Landmark,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type {
  Airline,
  Booking,
  Destination,
  Hotel,
  PaymentMethod,
  PrivateJet,
  TourPackage,
  Vehicle,
} from '@/types/travel';
import { useApp } from './AppProvider';
import { formatPkr } from '@/lib/format';

interface BookingClientProps {
  national: Destination[];
  international: Destination[];
  packages: TourPackage[];
  vehicles: Vehicle[];
  airlines: Airline[];
  jets: PrivateJet[];
  hotels: Hotel[];
}

export function BookingClient({
  national,
  international,
  packages,
  vehicles,
  airlines,
  jets,
  hotels,
}: BookingClientProps) {
  const searchParams = useSearchParams();
  const { user, settings } = useApp();

  const initialType = (searchParams.get('type') as Booking['bookingType']) || 'international';
  const [bookingType, setBookingType] = useState<Booking['bookingType']>(
    ['national', 'international', 'airline', 'private_jet', 'hotel', 'package', 'transport'].includes(
      initialType
    )
      ? initialType
      : 'international'
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [passengers, setPassengers] = useState(Math.max(1, Number(searchParams.get('passengers') || 2)));
  const [travelDate, setTravelDate] = useState(
    searchParams.get('travelDate') || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)
  );
  const [returnDate, setReturnDate] = useState(
    searchParams.get('returnDate') || new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10)
  );
  const [packageSelection, setPackageSelection] = useState(searchParams.get('package') || '');
  const [transportSelection, setTransportSelection] = useState(searchParams.get('transport') || '');
  const [airlineOrJetSelection, setAirlineOrJetSelection] = useState(searchParams.get('airline') || '');
  const [accommodationSelection, setAccommodationSelection] = useState(searchParams.get('hotel') || '');
  const [foodPreference, setFoodPreference] = useState(
    searchParams.get('food') || 'Pakistani & Continental Cuisine'
  );
  const [specialRequests, setSpecialRequests] = useState(searchParams.get('special') || '');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Payment step states
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [paymentPlan, setPaymentPlan] = useState<'advance' | 'full'>('advance');
  const [txRef, setTxRef] = useState('');
  const [paying, setPaying] = useState(false);
  const [paymentMsg, setPaymentMsg] = useState('');
  const [paymentError, setPaymentError] = useState('');

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.fullName);
      setEmail((prev) => prev || user.email);
      setPhone((prev) => prev || user.phone);
      setCountry((prev) => prev || user.country || 'Pakistan');
    }
  }, [user]);

  const availableDestinations = useMemo(() => {
    if (bookingType === 'national' || bookingType === 'transport') return national;
    if (bookingType === 'international' || bookingType === 'package') return international;
    return [...national, ...international];
  }, [bookingType, national, international]);

  useEffect(() => {
    if (!destination && availableDestinations.length > 0) {
      setDestination(availableDestinations[0].name);
    }
  }, [destination, availableDestinations]);

  const daysCount = useMemo(() => {
    const start = new Date(travelDate).getTime();
    const end = new Date(returnDate).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 5;
    return Math.max(1, Math.ceil((end - start) / 86400000));
  }, [travelDate, returnDate]);

  // Dynamic Price Calculation
  const pricing = useMemo(() => {
    const queryPrice = Number(searchParams.get('price') || 0);
    let basePkg = 0;

    const matchedPkg = packages.find((p) => packageSelection.includes(p.code));
    const matchedDest = [...national, ...international].find((d) => d.name === destination);

    if (matchedPkg) {
      basePkg = matchedPkg.startingPricePkr * passengers;
    } else if (matchedDest && bookingType !== 'transport' && bookingType !== 'hotel' && bookingType !== 'airline' && bookingType !== 'private_jet') {
      basePkg = matchedDest.pricePkr * passengers;
    } else if (queryPrice > 0) {
      basePkg = queryPrice;
    }

    let addServices = 0;

    // Transport cost
    const matchedVeh = vehicles.find((v) => transportSelection.includes(v.name));
    if (matchedVeh) {
      addServices += matchedVeh.pricePerDayPkr * daysCount;
    }

    // Hotel cost
    const matchedHotel = hotels.find((h) => accommodationSelection.includes(h.name));
    if (matchedHotel) {
      const matchedRoom = matchedHotel.rooms.find((r) => accommodationSelection.includes(r.type)) || matchedHotel.rooms[0];
      if (matchedRoom && bookingType !== 'hotel') {
        addServices += matchedRoom.pricePerNightPkr * daysCount;
      } else if (matchedRoom && bookingType === 'hotel' && basePkg === 0) {
        basePkg = matchedRoom.pricePerNightPkr * daysCount;
      }
    }

    // Airline / Jet cost
    const matchedJet = jets.find((j) => airlineOrJetSelection.includes(j.aircraftName));
    const matchedAirline = airlines.find((a) => airlineOrJetSelection.includes(a.name));
    if (matchedJet) {
      if (bookingType === 'private_jet' && basePkg === 0) {
        basePkg = matchedJet.estimatedHourlyOrTripPkr;
      } else if (bookingType !== 'private_jet') {
        addServices += matchedJet.estimatedHourlyOrTripPkr;
      }
    } else if (matchedAirline) {
      if (bookingType === 'airline' && basePkg === 0) {
        basePkg = matchedAirline.baseEstimatePkr * passengers;
      } else if (bookingType !== 'airline') {
        addServices += matchedAirline.baseEstimatePkr * passengers;
      }
    }

    if (basePkg === 0 && matchedDest) {
      basePkg = matchedDest.pricePkr * passengers;
    }

    const subtotal = basePkg + addServices;
    const taxes = Math.round(subtotal * 0.05);
    const total = subtotal + taxes;
    const advance = Math.round(total * 0.3);
    const remaining = Math.max(0, total - advance);

    return { basePkg, addServices, taxes, total, advance, remaining };
  }, [
    searchParams,
    packages,
    packageSelection,
    national,
    international,
    destination,
    passengers,
    bookingType,
    vehicles,
    transportSelection,
    daysCount,
    hotels,
    accommodationSelection,
    jets,
    airlines,
    airlineOrJetSelection,
  ]);

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingType,
          fullName,
          email,
          phone,
          country,
          destination,
          passengers,
          travelDate,
          returnDate,
          packageSelection,
          transportSelection,
          airlineOrJetSelection,
          accommodationSelection,
          foodPreference,
          specialRequests,
          packagePricePkr: pricing.basePkg,
          additionalServicesPkr: pricing.addServices,
        }),
      });
      const data = (await res.json()) as { booking?: Booking; error?: string };
      if (!res.ok || !data.booking) {
        setError(data.error || 'Could not submit booking request.');
      } else {
        setCreatedBooking(data.booking);
      }
    } catch {
      setError('Network error submitting booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createdBooking) return;
    setPaying(true);
    setPaymentError('');
    setPaymentMsg('');
    try {
      const res = await fetch('/api/payments/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: createdBooking.id,
          paymentMethod,
          paymentPlan,
          transactionReference: txRef,
        }),
      });
      const data = (await res.json()) as {
        booking?: Booking;
        gatewayMessage?: string;
        error?: string;
      };
      if (!res.ok || !data.booking) {
        setPaymentError(data.error || 'Payment submission failed.');
      } else {
        setCreatedBooking(data.booking);
        setPaymentMsg(data.gatewayMessage || 'Payment recorded.');
      }
    } catch {
      setPaymentError('Unable to reach payment processor.');
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="bg-[#F4F6F9] min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8">
          <span className="inline-block rounded-full bg-[#0A192F] px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            Complete Travel Reservation
          </span>
          <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
            {createdBooking ? `Payment & Confirmation – ${createdBooking.bookingRef}` : 'Book Your Journey'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Configure your national or international itinerary, transport, flight or private jet, accommodation, and dining preferences.
          </p>
        </div>

        {!createdBooking ? (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <form
              onSubmit={handleSubmitBooking}
              className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6"
            >
              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0A192F] mb-2">
                  1. Tour / Service Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'national', label: 'National Tour' },
                      { id: 'international', label: 'International Tour' },
                      { id: 'package', label: 'Tour Package' },
                      { id: 'airline', label: 'Airline Ticket' },
                      { id: 'private_jet', label: 'Private Jet' },
                      { id: 'hotel', label: 'Hotel Stay' },
                      { id: 'transport', label: 'PK Transport' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBookingType(item.id)}
                      className={`rounded-xl px-3 py-2 text-xs font-bold border transition cursor-pointer ${
                        bookingType === item.id
                          ? 'bg-[#0A192F] text-[#E6C86E] border-[#0A192F]'
                          : 'bg-[#F4F6F9] text-slate-700 border-slate-200 hover:border-[#D4AF37]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Hamza Siddiqui"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 3XX XXXXXXX"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Departure Country *</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Destination *</label>
                  <input
                    list="dest-suggestions"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Select or type destination"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                  <datalist id="dest-suggestions">
                    {availableDestinations.map((d) => (
                      <option key={d.id} value={d.name} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Number of Passengers *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    required
                    value={passengers}
                    onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Travel Date *</label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Return Date *</label>
                  <input
                    type="date"
                    required
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Package Selection</label>
                  <select
                    value={packageSelection}
                    onChange={(e) => setPackageSelection(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="">Standard Destination Package</option>
                    {packages.map((p) => (
                      <option key={p.id} value={`${p.code}: ${p.name}`}>
                        {p.code}: {p.name} ({formatPkr(p.startingPricePkr)}/person)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Airline or Private Jet Selection
                  </label>
                  <select
                    value={airlineOrJetSelection}
                    onChange={(e) => setAirlineOrJetSelection(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="">No Air Booking Needed / Own Ticket</option>
                    <optgroup label="International Airlines (Estimated)">
                      {airlines.map((a) => (
                        <option key={a.id} value={a.name}>
                          {a.name} ({formatPkr(a.baseEstimatePkr)} est./pax)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Private Jets (Indicative Charter)">
                      {jets.map((j) => (
                        <option key={j.id} value={`${j.category}: ${j.aircraftName}`}>
                          {j.category} – {j.aircraftName} ({formatPkr(j.estimatedHourlyOrTripPkr)})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Transport Selection (Pakistan Fleet)
                  </label>
                  <select
                    value={transportSelection}
                    onChange={(e) => setTransportSelection(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="">Standard Airport Transfers Only</option>
                    {vehicles.map((v) => (
                      <option key={v.id} value={`${v.name} (${v.category})`}>
                        {v.name} – {v.category} ({formatPkr(v.pricePerDayPkr)}/day)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Accommodation Selection
                  </label>
                  <select
                    value={accommodationSelection}
                    onChange={(e) => setAccommodationSelection(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="">Included Package Luxury Hotel</option>
                    {hotels.map((h) =>
                      h.rooms.map((r) => (
                        <option key={`${h.id}-${r.type}`} value={`${h.name} – ${r.type} Room`}>
                          {h.name} ({r.type}) – {formatPkr(r.pricePerNightPkr)}/night
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Food &amp; Hospitality Preference
                  </label>
                  <select
                    value={foodPreference}
                    onChange={(e) => setFoodPreference(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option>Pakistani &amp; Continental Cuisine</option>
                    <option>Breakfast, Lunch &amp; Dinner Full Board</option>
                    <option>Pakistani Halal Food</option>
                    <option>Continental Food</option>
                    <option>International Cuisine</option>
                    <option>Vegetarian Meals</option>
                    <option>Fresh Juices, Tea, Coffee &amp; Snacks</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Special Requests</label>
                  <input
                    type="text"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Wheelchair access, visa guidance, honeymoon setup..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-4 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] transition cursor-pointer disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Submit Booking Request &amp; Proceed to Payment</span>
              </button>
            </form>

            {/* Live Summary Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl bg-[#0A192F] p-6 text-white shadow-xl border border-[#D4AF37]/40 sticky top-24">
                <h2 className="font-serif-display text-2xl font-bold text-[#E6C86E] border-b border-white/10 pb-3">
                  Booking Summary
                </h2>
                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Destination:</span>
                    <span className="font-bold text-right">{destination || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Duration:</span>
                    <span className="font-semibold">{daysCount} Nights/Days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Passengers:</span>
                    <span className="font-semibold">{passengers}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-slate-300">Package / Base Cost:</span>
                    <span>{formatPkr(pricing.basePkg)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Additional Services:</span>
                    <span>{formatPkr(pricing.addServices)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Taxes &amp; Handling (5%):</span>
                    <span>{formatPkr(pricing.taxes)}</span>
                  </div>
                  <div className="border-t border-[#D4AF37]/40 pt-3 flex justify-between text-lg font-extrabold text-[#D4AF37]">
                    <span>Total Estimate:</span>
                    <span>{formatPkr(pricing.total)}</span>
                  </div>
                  <div className="rounded-xl bg-[#06101f] p-3.5 text-xs space-y-1.5 mt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">30% Advance Deposit:</span>
                      <span className="font-bold text-emerald-400">{formatPkr(pricing.advance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Remaining Balance:</span>
                      <span className="font-semibold text-slate-200">{formatPkr(pricing.remaining)}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-slate-400 leading-relaxed">
                  All bookings are reviewed and confirmed by an authorized ILYAS TRAVEL AGENCY specialist before final ticket/hotel issuance.
                </p>
              </div>
            </aside>
          </div>
        ) : (
          /* SECURE PAYMENT STEP */
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 mb-6">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                <div>
                  <h2 className="font-bold text-emerald-950">
                    Booking Request Saved ({createdBooking.bookingRef})
                  </h2>
                  <p className="text-xs text-emerald-800">
                    Status: <strong className="uppercase">{createdBooking.status}</strong> • Complete your advance or full payment below, or manage anytime from your Customer Dashboard.
                  </p>
                </div>
              </div>

              {paymentMsg ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-[#0A192F] text-white p-5">
                    <p className="font-bold text-[#E6C86E]">Payment Recorded Successfully</p>
                    <p className="text-sm text-slate-200 mt-1">{paymentMsg}</p>
                    <p className="text-xs text-slate-400 mt-2">
                      Method: {createdBooking.paymentMethod} • Ref: {createdBooking.paymentReference} • Payment Status:{' '}
                      <strong className="uppercase text-[#D4AF37]">{createdBooking.paymentStatus}</strong>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#0A192F]"
                    >
                      <FileText className="h-4 w-4" /> View Booking &amp; Invoice in Dashboard
                    </Link>
                    <Link
                      href="/"
                      className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
                    >
                      Return Home
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePaymentSubmit} className="space-y-5">
                  <h3 className="font-serif-display text-2xl font-bold text-[#0A192F] flex items-center gap-2">
                    <Lock className="h-5 w-5 text-[#B89225]" /> Select Secure Payment Option
                  </h3>

                  {paymentError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                      {paymentError}
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'Bank Transfer', icon: Landmark },
                        { id: 'JazzCash', icon: Smartphone },
                        { id: 'EasyPaisa', icon: Smartphone },
                        { id: 'Debit Card', icon: CreditCard },
                        { id: 'Credit Card', icon: CreditCard },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-bold transition cursor-pointer ${
                          paymentMethod === m.id
                            ? 'border-[#0A192F] bg-[#0A192F] text-[#E6C86E]'
                            : 'border-slate-200 bg-[#F4F6F9] text-slate-800 hover:border-[#D4AF37]'
                        }`}
                      >
                        <m.icon className="h-4 w-4 shrink-0" />
                        <span>{m.id}</span>
                      </button>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentPlan('advance')}
                      className={`rounded-xl border p-3.5 text-left cursor-pointer ${
                        paymentPlan === 'advance'
                          ? 'border-[#D4AF37] bg-amber-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#0A192F]">30% Advance Payment</span>
                      <span className="text-lg font-extrabold text-[#B89225]">
                        {formatPkr(Math.round(createdBooking.totalPricePkr * 0.3))}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentPlan('full')}
                      className={`rounded-xl border p-3.5 text-left cursor-pointer ${
                        paymentPlan === 'full'
                          ? 'border-[#D4AF37] bg-amber-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#0A192F]">100% Full Payment</span>
                      <span className="text-lg font-extrabold text-[#0A192F]">
                        {formatPkr(createdBooking.totalPricePkr)}
                      </span>
                    </button>
                  </div>

                  {paymentMethod === 'Bank Transfer' ||
                  paymentMethod === 'JazzCash' ||
                  paymentMethod === 'EasyPaisa' ? (
                    <div className="rounded-xl bg-[#F4F6F9] border border-slate-200 p-4 space-y-3 text-xs">
                      <p className="font-bold text-[#0A192F]">
                        Official {paymentMethod} Account Instructions:
                      </p>
                      <p className="text-slate-700 whitespace-pre-line">
                        {paymentMethod === 'Bank Transfer'
                          ? settings.bankDetails
                          : paymentMethod === 'JazzCash'
                          ? settings.jazzCashDetails
                          : settings.easyPaisaDetails}
                      </p>
                      <div>
                        <label className="block font-semibold text-[#0A192F] mb-1">
                          Enter {paymentMethod} Transaction / TID Reference *
                        </label>
                        <input
                          type="text"
                          required
                          value={txRef}
                          onChange={(e) => setTxRef(e.target.value)}
                          placeholder="e.g. TID-98431209"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#F4F6F9] border border-slate-200 p-4 text-xs text-slate-700 space-y-2">
                      <p className="font-bold text-[#0A192F] flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" /> Tokenized Gateway Checkout ({paymentMethod})
                      </p>
                      <p>
                        For PCI-DSS compliance, ILYAS TRAVEL AGENCY never collects or stores raw card numbers or CVVs on our servers. Clicking confirm generates a secure payment gateway session reference for authorized capture.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={paying}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-3.5 text-sm font-bold text-[#0A192F] hover:bg-[#E6C86E] cursor-pointer disabled:opacity-60"
                    >
                      {paying && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>Submit Payment ({paymentMethod})</span>
                    </button>
                    <Link
                      href="/dashboard"
                      className="rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-700"
                    >
                      Pay Later in Dashboard
                    </Link>
                  </div>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0A192F] text-white p-6 sm:p-7 h-fit space-y-3 border border-[#D4AF37]/40">
              <h3 className="font-serif-display text-xl font-bold text-[#E6C86E]">
                Invoice Breakdown – {createdBooking.bookingRef}
              </h3>
              <div className="text-sm space-y-2 border-t border-white/10 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">Guest:</span>
                  <span>{createdBooking.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Destination:</span>
                  <span>{createdBooking.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Package Price:</span>
                  <span>{formatPkr(createdBooking.packagePricePkr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Additional Services:</span>
                  <span>{formatPkr(createdBooking.additionalServicesPkr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Taxes &amp; Fees:</span>
                  <span>{formatPkr(createdBooking.taxesAndFeesPkr)}</span>
                </div>
                <div className="border-t border-white/15 pt-2 flex justify-between font-extrabold text-[#D4AF37] text-base">
                  <span>Total Amount:</span>
                  <span>{formatPkr(createdBooking.totalPricePkr)}</span>
                </div>
                <div className="flex justify-between text-xs text-emerald-400">
                  <span>Advance Required / Paid:</span>
                  <span>{formatPkr(createdBooking.advancePaymentPkr)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Remaining Balance:</span>
                  <span>{formatPkr(createdBooking.remainingBalancePkr)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
