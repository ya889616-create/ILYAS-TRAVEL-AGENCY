'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Building2,
  Car,
  CheckCircle2,
  FileText,
  Globe2,
  Loader2,
  Plane,
  Plus,
  Save,
  Settings,
  ShieldAlert,
  Trash2,
  Upload,
  Users,
  XCircle,
} from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import type {
  Airline,
  Booking,
  ContactInquiry,
  Destination,
  Hotel,
  PrivateJet,
  SiteSettings,
  TourPackage,
  User,
  Vehicle,
} from '@/types/travel';
import { formatPkr } from '@/lib/format';
import { InvoiceModal } from '@/components/InvoiceModal';

interface AdminOverview {
  stats: {
    totalCustomers: number;
    totalBookings: number;
    pendingBookings: number;
    confirmedBookings: number;
    totalRevenuePkr: number;
    popularDestinations: { destination: string; count: number }[];
  };
  bookings: Booking[];
  customers: User[];
  inquiries: ContactInquiry[];
  destinations: Destination[];
  vehicles: Vehicle[];
  airlines: Airline[];
  privateJets: PrivateJet[];
  hotels: Hotel[];
  tourPackages: TourPackage[];
  siteSettings: SiteSettings;
}

type AdminTab =
  | 'bookings'
  | 'destinations'
  | 'vehicles'
  | 'aviation'
  | 'hotels_packages'
  | 'customers'
  | 'settings';

export default function AdminDashboardPage() {
  const { user, refreshSettings } = useApp();
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<AdminTab>('bookings');
  const [toast, setToast] = useState('');
  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);

  // New Destination Form
  const [newDestName, setNewDestName] = useState('');
  const [newDestCountry, setNewDestCountry] = useState('Pakistan');
  const [newDestScope, setNewDestScope] = useState<'national' | 'international'>('national');
  const [newDestRegion, setNewDestRegion] = useState('');
  const [newDestTagline, setNewDestTagline] = useState('');
  const [newDestDuration, setNewDestDuration] = useState('5 Days / 4 Nights');
  const [newDestPrice, setNewDestPrice] = useState(95000);
  const [newDestImage, setNewDestImage] = useState('/images/pakistan-hunza.jpg');
  const [newDestDesc, setNewDestDesc] = useState('');
  const [newDestVisa, setNewDestVisa] = useState('Tourist visa guidance included.');

  // New Vehicle Form
  const [newVehName, setNewVehName] = useState('');
  const [newVehModel, setNewVehModel] = useState('2025 Executive');
  const [newVehCat, setNewVehCat] = useState('Small Vehicles');
  const [newVehCap, setNewVehCap] = useState(4);
  const [newVehPrice, setNewVehPrice] = useState(28000);

  // Settings Form
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadOverview = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (!res.ok) {
        setError('Admin authorization required. Please sign in with an administrator account.');
        return;
      }
      const json = (await res.json()) as AdminOverview;
      setData(json);
      setSettingsForm(json.siteSettings);
    } catch {
      setError('Failed to load admin dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      void loadOverview();
    } else if (user) {
      setLoading(false);
      setError('Access denied: Administrator privileges required.');
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleUploadImage = async (file: File) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const json = (await res.json()) as { url?: string; error?: string };
    if (res.ok && json.url) {
      setNewDestImage(json.url);
      notify(`Uploaded photo: ${json.url}`);
    } else {
      notify(json.error || 'Upload failed.');
    }
  };

  const handleUpdateBooking = async (
    id: number,
    updates: { status?: string; paymentStatus?: string; adminNotes?: string }
  ) => {
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'admin_update', ...updates }),
    });
    if (res.ok) {
      notify('Booking updated.');
      await loadOverview();
    }
  };

  const handleCreateDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/destinations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newDestName,
        country: newDestCountry,
        scope: newDestScope,
        region: newDestRegion,
        tagline: newDestTagline,
        duration: newDestDuration,
        pricePkr: newDestPrice,
        imageUrl: newDestImage,
        description: newDestDesc,
        visaInfo: newDestVisa,
      }),
    });
    if (res.ok) {
      setNewDestName('');
      setNewDestDesc('');
      notify('Destination added to catalog.');
      await loadOverview();
    }
  };

  const handleQuickDestPrice = async (id: number, pricePkr: number) => {
    const res = await fetch('/api/admin/destinations', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, pricePkr }),
    });
    if (res.ok) {
      notify('Destination price updated.');
      await loadOverview();
    }
  };

  const handleDeleteDestination = async (id: number) => {
    if (!confirm('Delete this destination?')) return;
    const res = await fetch(`/api/admin/destinations?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      notify('Destination deleted.');
      await loadOverview();
    }
  };

  const handleFleetUpdate = async (entity: string, id: number, updates: Record<string, unknown>) => {
    const res = await fetch('/api/admin/fleet', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entity, id, updates }),
    });
    if (res.ok) {
      notify(`${entity} updated successfully.`);
      await loadOverview();
    }
  };

  const handleCreateVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/fleet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entity: 'vehicle',
        payload: {
          name: newVehName,
          model: newVehModel,
          category: newVehCat,
          capacity: newVehCap,
          pricePerDayPkr: newVehPrice,
          imageUrl:
            newVehCat === 'Coaster / Bus'
              ? '/images/vehicle-coaster.svg'
              : newVehCat === 'Hiace / Grand Cabin'
              ? '/images/vehicle-hiace.svg'
              : '/images/vehicle-sedan.svg',
        },
      }),
    });
    if (res.ok) {
      setNewVehName('');
      notify('New vehicle added.');
      await loadOverview();
    }
  };

  const handleDeleteFleet = async (entity: string, id: number) => {
    if (!confirm(`Delete this ${entity}?`)) return;
    const res = await fetch(`/api/admin/fleet?entity=${entity}&id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      notify('Deleted successfully.');
      await loadOverview();
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settingsForm),
    });
    if (res.ok) {
      await refreshSettings();
      notify('Agency contact, map & payment settings updated.');
      await loadOverview();
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F4F6F9]">
        <Loader2 className="h-8 w-8 animate-spin text-[#0A192F]" />
      </div>
    );
  }

  if (!user || user.role !== 'admin' || error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F4F6F9] px-4">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="h-12 w-12 text-amber-600 mx-auto mb-3" />
          <h1 className="font-serif-display text-2xl font-bold text-[#0A192F]">Protected Admin Portal</h1>
          <p className="mt-2 text-sm text-slate-600">
            {error || 'Please sign in with an Administrator account to manage tours, pricing, bookings, and settings.'}
          </p>
          <Link
            href="/auth"
            className="mt-6 inline-block rounded-xl bg-[#0A192F] px-6 py-3 text-sm font-bold text-[#E6C86E]"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="bg-[#F4F6F9] min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 space-y-8">
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#0A192F] border border-[#D4AF37] px-6 py-3 text-xs font-bold text-[#E6C86E] shadow-2xl">
            {toast}
          </div>
        )}

        {/* Header */}
        <div className="rounded-2xl bg-[#0A192F] p-6 sm:p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              ILYAS TRAVEL AGENCY – Command Center
            </span>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-bold mt-1">
              Admin Dashboard
            </h1>
          </div>
          <div className="text-right text-xs text-slate-300">
            <p>Signed in as: <strong className="text-[#E6C86E]">{user.email}</strong></p>
            <p>Role: Administrator (Full RBAC Access)</p>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {[
            { label: 'Total Customers', value: data.stats.totalCustomers },
            { label: 'Total Bookings', value: data.stats.totalBookings },
            { label: 'Pending Bookings', value: data.stats.pendingBookings },
            { label: 'Confirmed Bookings', value: data.stats.confirmedBookings },
            { label: 'Total Revenue', value: formatPkr(data.stats.totalRevenuePkr) },
            {
              label: 'Top Destination',
              value: data.stats.popularDestinations[0]?.destination || 'N/A',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="block text-[11px] font-bold uppercase text-slate-500">{stat.label}</span>
              <span className="mt-1 block text-lg font-extrabold text-[#0A192F] truncate">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-300 pb-3">
          {(
            [
              { id: 'bookings', label: 'Bookings & Invoices', icon: BarChart3 },
              { id: 'destinations', label: 'National & Intl Destinations', icon: Globe2 },
              { id: 'vehicles', label: 'Vehicles & Rental Prices', icon: Car },
              { id: 'aviation', label: 'Airlines & Private Jets', icon: Plane },
              { id: 'hotels_packages', label: 'Hotels & Packages', icon: Building2 },
              { id: 'customers', label: 'Customers & Inquiries', icon: Users },
              { id: 'settings', label: 'Contact & Payment Settings', icon: Settings },
            ] as const
          ).map((tItem) => (
            <button
              key={tItem.id}
              type="button"
              onClick={() => setTab(tItem.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                tab === tItem.id
                  ? 'bg-[#0A192F] text-[#E6C86E]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              <tItem.icon className="h-4 w-4" />
              <span>{tItem.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: BOOKINGS */}
        {tab === 'bookings' && (
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
              All Bookings ({data.bookings.length})
            </h2>
            {data.bookings.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
                No bookings submitted yet. Any booking created on the Booking Checkout page appears here immediately.
              </div>
            ) : (
              data.bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-[#B89225]">{b.bookingRef} • {b.bookingType.toUpperCase()}</span>
                      <h3 className="text-lg font-bold text-[#0A192F]">
                        {b.fullName} — {b.destination}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {b.email} • {b.phone} • {b.passengers} Pax • {b.travelDate} → {b.returnDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-extrabold text-[#0A192F]">{formatPkr(b.totalPricePkr)}</p>
                      <p className="text-xs text-slate-500">
                        Status: <strong className="uppercase">{b.status}</strong> | Pay:{' '}
                        <strong className="uppercase">{b.paymentStatus}</strong> ({b.paymentMethod || 'None'})
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleUpdateBooking(b.id, { status: 'confirmed' })}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Approve &amp; Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateBooking(b.id, { status: 'rejected' })}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateBooking(b.id, { paymentStatus: 'paid' })}
                      className="rounded-lg bg-[#0A192F] px-3 py-1.5 text-xs font-bold text-[#E6C86E] cursor-pointer"
                    >
                      Mark Paid
                    </button>
                    <button
                      type="button"
                      onClick={() => setInvoiceBooking(b)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" /> Generate Invoice
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: DESTINATIONS */}
        {tab === 'destinations' && (
          <div className="space-y-8">
            <form
              onSubmit={handleCreateDestination}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
            >
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] flex items-center gap-2">
                <Plus className="h-5 w-5 text-[#B89225]" /> Add National Destination or International Country
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  type="text"
                  required
                  placeholder="Destination / Country Name"
                  value={newDestName}
                  onChange={(e) => setNewDestName(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Country (e.g. Pakistan, Italy)"
                  value={newDestCountry}
                  onChange={(e) => setNewDestCountry(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <select
                  value={newDestScope}
                  onChange={(e) => setNewDestScope(e.target.value as 'national' | 'international')}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="national">National Tour (Pakistan)</option>
                  <option value="international">International Tour</option>
                </select>
                <input
                  type="text"
                  placeholder="Region (e.g. Europe / Gilgit)"
                  value={newDestRegion}
                  onChange={(e) => setNewDestRegion(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Tagline"
                  value={newDestTagline}
                  onChange={(e) => setNewDestTagline(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 7 Days / 6 Nights)"
                  value={newDestDuration}
                  onChange={(e) => setNewDestDuration(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Package Price (PKR)"
                  value={newDestPrice}
                  onChange={(e) => setNewDestPrice(Number(e.target.value))}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4AF37] bg-[#F4F6F9] px-3 py-2 text-xs font-bold text-[#0A192F] cursor-pointer">
                  <Upload className="h-4 w-4" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleUploadImage(f);
                    }}
                  />
                </label>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Description"
                  value={newDestDesc}
                  onChange={(e) => setNewDestDesc(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Visa & Travel Info"
                  value={newDestVisa}
                  onChange={(e) => setNewDestVisa(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Selected image: {newDestImage}</span>
                <button
                  type="submit"
                  className="rounded-xl bg-[#D4AF37] px-6 py-2.5 text-xs font-bold text-[#0A192F] cursor-pointer"
                >
                  Add Destination
                </button>
              </div>
            </form>

            <div className="grid gap-4 md:grid-cols-2">
              {data.destinations.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#B89225]">
                      {d.scope} • {d.region}
                    </span>
                    <h3 className="font-bold text-[#0A192F]">{d.name}</h3>
                    <p className="text-xs text-slate-500">{d.duration}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue={d.pricePkr}
                      onBlur={(e) => {
                        const val = Number(e.target.value);
                        if (val !== d.pricePkr) void handleQuickDestPrice(d.id, val);
                      }}
                      className="w-28 rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteDestination(d.id)}
                      className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                      aria-label="Delete Destination"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: VEHICLES */}
        {tab === 'vehicles' && (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateVehicle}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
            >
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">Add Vehicle</h2>
              <div className="grid gap-3 sm:grid-cols-5">
                <input
                  type="text"
                  required
                  placeholder="Vehicle Name"
                  value={newVehName}
                  onChange={(e) => setNewVehName(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Model"
                  value={newVehModel}
                  onChange={(e) => setNewVehModel(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <select
                  value={newVehCat}
                  onChange={(e) => setNewVehCat(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option>Small Vehicles</option>
                  <option>Coaster / Bus</option>
                  <option>Hiace / Grand Cabin</option>
                </select>
                <input
                  type="number"
                  placeholder="Seats"
                  value={newVehCap}
                  onChange={(e) => setNewVehCap(Number(e.target.value))}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="PKR / Day"
                  value={newVehPrice}
                  onChange={(e) => setNewVehPrice(Number(e.target.value))}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#D4AF37] px-5 py-2 text-xs font-bold text-[#0A192F] cursor-pointer"
              >
                Add Vehicle
              </button>
            </form>

            <div className="grid gap-4 md:grid-cols-2">
              {data.vehicles.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#B89225]">{v.category}</span>
                    <h3 className="font-bold text-[#0A192F]">{v.name}</h3>
                    <p className="text-xs text-slate-500">
                      {v.model} • {v.capacity} Seats
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue={v.pricePerDayPkr}
                      onBlur={(e) => {
                        const val = Number(e.target.value);
                        if (val !== v.pricePerDayPkr) {
                          void handleFleetUpdate('vehicle', v.id, { pricePerDayPkr: val });
                        }
                      }}
                      className="w-28 rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteFleet('vehicle', v.id)}
                      className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: AIRLINES & PRIVATE JETS */}
        {tab === 'aviation' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
                Private Jets (Configurable Indicative Prices)
              </h2>
              {data.privateJets.map((j) => (
                <div
                  key={j.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#B89225]">{j.category}</span>
                    <h3 className="font-bold text-[#0A192F]">{j.aircraftName}</h3>
                    <p className="text-xs text-slate-500">Up to {j.capacity} Passengers</p>
                  </div>
                  <input
                    type="number"
                    defaultValue={j.estimatedHourlyOrTripPkr}
                    onBlur={(e) => {
                      const val = Number(e.target.value);
                      if (val !== j.estimatedHourlyOrTripPkr) {
                        void handleFleetUpdate('jet', j.id, { estimatedHourlyOrTripPkr: val });
                      }
                    }}
                    className="w-32 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
                Airlines (Base Estimate PKR)
              </h2>
              {data.airlines.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#B89225]">{a.code}</span>
                    <h3 className="font-bold text-[#0A192F]">{a.name}</h3>
                    <p className="text-xs text-slate-500">{a.country}</p>
                  </div>
                  <input
                    type="number"
                    defaultValue={a.baseEstimatePkr}
                    onBlur={(e) => {
                      const val = Number(e.target.value);
                      if (val !== a.baseEstimatePkr) {
                        void handleFleetUpdate('airline', a.id, { baseEstimatePkr: val });
                      }
                    }}
                    className="w-32 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: HOTELS & PACKAGES */}
        {tab === 'hotels_packages' && (
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
                International Tour Packages (Editable Starting Prices)
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {data.tourPackages.map((p) => (
                  <div key={p.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                    <span className="text-xs font-bold text-[#B89225]">{p.code}</span>
                    <h3 className="font-bold text-[#0A192F]">{p.name}</h3>
                    <label className="block text-[11px] text-slate-500">Starting Price (PKR)</label>
                    <input
                      type="number"
                      defaultValue={p.startingPricePkr}
                      onBlur={(e) => {
                        const val = Number(e.target.value);
                        if (val !== p.startingPricePkr) {
                          void handleFleetUpdate('package', p.id, { startingPricePkr: val });
                        }
                      }}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
                Partner Hotels &amp; Nightly Room Rates
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {data.hotels.map((h) => (
                  <div key={h.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-[#0A192F]">{h.name}</h3>
                        <p className="text-xs text-slate-500">{h.city}, {h.country}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {h.rooms.map((r, rIdx) => (
                        <div key={r.type} className="rounded-lg bg-[#F4F6F9] p-2">
                          <span className="block font-bold">{r.type} Room</span>
                          <input
                            type="number"
                            defaultValue={r.pricePerNightPkr}
                            onBlur={(e) => {
                              const val = Number(e.target.value);
                              if (val !== r.pricePerNightPkr) {
                                const updatedRooms = h.rooms.map((rm, i) =>
                                  i === rIdx ? { ...rm, pricePerNightPkr: val } : rm
                                );
                                void handleFleetUpdate('hotel', h.id, { rooms: updatedRooms });
                              }
                            }}
                            className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 font-bold"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CUSTOMERS & INQUIRIES */}
        {tab === 'customers' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-4">
                Registered Accounts ({data.customers.length})
              </h2>
              <div className="space-y-3">
                {data.customers.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl bg-[#F4F6F9] p-3 text-xs">
                    <div>
                      <p className="font-bold text-[#0A192F]">{c.fullName}</p>
                      <p className="text-slate-500">{c.email} • {c.phone || 'No phone'}</p>
                    </div>
                    <span className="rounded-full bg-[#0A192F] px-2.5 py-0.5 font-bold uppercase text-[#E6C86E]">
                      {c.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] mb-4">
                Contact Form Inquiries ({data.inquiries.length})
              </h2>
              <div className="space-y-3">
                {data.inquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">No contact inquiries submitted yet.</p>
                ) : (
                  data.inquiries.map((inq) => (
                    <div key={inq.id} className="rounded-xl bg-[#F4F6F9] p-3.5 text-xs space-y-1">
                      <div className="flex justify-between font-bold text-[#0A192F]">
                        <span>{inq.fullName} ({inq.email})</span>
                        <span>{inq.createdAt.slice(0, 10)}</span>
                      </div>
                      <p className="font-semibold text-[#B89225]">{inq.subject}</p>
                      <p className="text-slate-700">{inq.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: CONTACT & SITE SETTINGS */}
        {tab === 'settings' && settingsForm && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
          >
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
              Company Contact, WhatsApp, Map &amp; Payment Account Settings
            </h2>
            <p className="text-xs text-slate-600">
              All contact details displayed on the Contact Us page, Footer, WhatsApp button, and Invoices are controlled directly here.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp Number (digits with country code, e.g. 923001234567)
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="text"
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Support Hours</label>
                <input
                  type="text"
                  value={settingsForm.supportHours}
                  onChange={(e) => setSettingsForm({ ...settingsForm, supportHours: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Office Address</label>
                <input
                  type="text"
                  value={settingsForm.officeAddress}
                  onChange={(e) => setSettingsForm({ ...settingsForm, officeAddress: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Google Maps Embed URL (from Google Maps Share → Embed a map)
                </label>
                <input
                  type="text"
                  value={settingsForm.googleMapsEmbedUrl}
                  onChange={(e) => setSettingsForm({ ...settingsForm, googleMapsEmbedUrl: e.target.value })}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Official Bank Transfer Details</label>
                <textarea
                  rows={2}
                  value={settingsForm.bankDetails}
                  onChange={(e) => setSettingsForm({ ...settingsForm, bankDetails: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">JazzCash Account Details</label>
                <textarea
                  rows={2}
                  value={settingsForm.jazzCashDetails}
                  onChange={(e) => setSettingsForm({ ...settingsForm, jazzCashDetails: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">EasyPaisa Account Details</label>
                <textarea
                  rows={2}
                  value={settingsForm.easyPaisaDetails}
                  onChange={(e) => setSettingsForm({ ...settingsForm, easyPaisaDetails: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A192F] px-6 py-3 text-sm font-bold text-[#E6C86E] hover:bg-[#0F2442] cursor-pointer"
            >
              <Save className="h-4 w-4" /> Save Agency Settings
            </button>
          </form>
        )}
      </div>

      {invoiceBooking && (
        <InvoiceModal
          booking={invoiceBooking}
          settings={data.siteSettings}
          onClose={() => setInvoiceBooking(null)}
        />
      )}
    </div>
  );
}
