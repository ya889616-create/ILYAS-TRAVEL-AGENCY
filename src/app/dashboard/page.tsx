'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Ban,
  Calendar,
  FileText,
  HeadphonesIcon,
  Loader2,
  LogOut,
  Save,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import type { Booking } from '@/types/travel';
import { formatPkr } from '@/lib/format';
import { InvoiceModal } from '@/components/InvoiceModal';

export default function CustomerDashboardPage() {
  const router = useRouter();
  const { user, setUser, refreshUser, settings } = useApp();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);

  // Profile editor
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { bookings: Booking[] };
        setBookings(data.bookings || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setPhone(user.phone);
      setCountry(user.country);
      void loadBookings();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg('');
    try {
      const res = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, phone, country }),
      });
      if (res.ok) {
        await refreshUser();
        setProfileMsg('Profile updated successfully.');
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCancelBooking = async (bookingId: number) => {
    if (!confirm('Cancel this booking request according to our cancellation policy?')) return;
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'cancel' }),
    });
    if (res.ok) {
      await loadBookings();
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
  };

  if (!loading && !user) {
    return (
      <div className="min-h-[70vh] bg-[#F4F6F9] flex items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="font-serif-display text-3xl font-bold text-[#0A192F]">Customer Dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">
            Please sign in or create a customer account to view your bookings, track confirmations, and download invoices.
          </p>
          <Link
            href="/auth"
            className="mt-6 inline-block rounded-xl bg-[#0A192F] px-6 py-3 text-sm font-bold text-[#E6C86E]"
          >
            Login / Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F6F9] min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0A192F] p-6 text-white shadow-lg">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Traveler Portal
            </span>
            <h1 className="font-serif-display text-3xl font-bold mt-1">
              Welcome, {user?.fullName}
            </h1>
            <p className="text-xs text-slate-300 mt-1">{user?.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/booking"
              className="rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E]"
            >
              + New Booking
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
            >
              <HeadphonesIcon className="h-4 w-4 text-[#D4AF37]" /> Support
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/40 px-4 py-2.5 text-xs font-bold text-red-200 hover:bg-red-950 cursor-pointer"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Bookings List */}
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F] flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#B89225]" /> My Bookings &amp; Status
            </h2>

            {loading ? (
              <div className="rounded-2xl bg-white p-10 text-center">
                <Loader2 className="h-6 w-6 animate-spin mx-auto text-[#0A192F]" />
              </div>
            ) : bookings.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <p className="text-slate-600 text-sm">You do not have any bookings under this account yet.</p>
                <Link
                  href="/booking"
                  className="mt-4 inline-block rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#0A192F]"
                >
                  Start Planning a Trip
                </Link>
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-bold text-[#B89225]">{b.bookingRef}</span>
                      <h3 className="font-serif-display text-2xl font-bold text-[#0A192F]">{b.destination}</h3>
                      <p className="text-xs text-slate-500">
                        {b.travelDate} to {b.returnDate} • {b.passengers} Passenger(s)
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                          b.status === 'confirmed' || b.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'cancelled' || b.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        Status: {b.status}
                      </span>
                      <span className="rounded-full bg-[#F4F6F9] px-3 py-1 text-xs font-bold uppercase text-[#0A192F]">
                        Payment: {b.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 text-xs text-slate-600">
                    <div>
                      <strong className="text-[#0A192F] block">Total Price</strong>
                      {formatPkr(b.totalPricePkr)}
                    </div>
                    <div>
                      <strong className="text-[#0A192F] block">Paid / Advance</strong>
                      {formatPkr(b.advancePaymentPkr)}
                    </div>
                    <div>
                      <strong className="text-[#0A192F] block">Remaining Balance</strong>
                      {formatPkr(b.remainingBalancePkr)}
                    </div>
                  </div>

                  {b.adminNotes && (
                    <div className="rounded-xl bg-[#F4F6F9] p-3 text-xs text-slate-700">
                      <strong>Agency Note:</strong> {b.adminNotes}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setInvoiceBooking(b)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A192F] px-4 py-2 text-xs font-bold text-[#E6C86E] cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" /> View / Download Invoice
                    </button>
                    {b.status !== 'cancelled' && b.status !== 'rejected' && (
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(b.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Ban className="h-3.5 w-3.5" /> Cancel Request
                      </button>
                    )}
                    <Link
                      href="/cancellation-policy"
                      className="inline-flex items-center px-3 py-2 text-xs text-slate-500 hover:underline"
                    >
                      Cancellation Policy
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Profile Editor */}
          <div className="lg:col-span-4 space-y-6">
            <form
              onSubmit={handleSaveProfile}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
            >
              <h2 className="font-serif-display text-xl font-bold text-[#0A192F] flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-[#B89225]" /> Edit Personal Information
              </h2>

              {profileMsg && (
                <p className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-800">
                  {profileMsg}
                </p>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-2.5 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E] cursor-pointer"
              >
                <Save className="h-4 w-4" /> Save Profile Changes
              </button>
            </form>
          </div>
        </div>
      </div>

      {invoiceBooking && (
        <InvoiceModal
          booking={invoiceBooking}
          settings={settings}
          onClose={() => setInvoiceBooking(null)}
        />
      )}
    </div>
  );
}
