'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HeadphonesIcon,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import { buildWhatsAppUrl } from '@/lib/format';

export default function ContactPage() {
  const { settings } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Tour Package & Booking Inquiry');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello ILYAS TRAVEL AGENCY! I would like to speak with customer support.'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSuccess('');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, subject, message }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not send message.');
      } else {
        setSuccess(data.message || 'Message received.');
        setFullName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setError('Network error sending inquiry.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#F4F6F9] min-h-screen pb-16">
      <section className="bg-[#0A192F] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#06101f] px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            <HeadphonesIcon className="h-3.5 w-3.5" /> 24/7 Traveler Support Desk
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            Contact Us &amp; Customer Support
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Reach our concierge team for custom Pakistan tours, international visa guidance, airline reservations, and private jet charter quotations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Dynamic Admin-Editable Contact Channels & Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
              Official Contact Information
            </h2>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A192F] text-[#D4AF37] shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-slate-500">Phone Number</span>
                  <span className="font-semibold text-[#0A192F]">{settings.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A192F] text-[#D4AF37] shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-slate-500">Email Address</span>
                  <span className="font-semibold text-[#0A192F]">{settings.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A192F] text-[#D4AF37] shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-slate-500">Office Address</span>
                  <span className="font-semibold text-[#0A192F]">{settings.officeAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A192F] text-[#D4AF37] shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-slate-500">Customer Support Hours</span>
                  <span className="font-semibold text-[#0A192F]">{settings.supportHours}</span>
                </div>
              </div>
            </div>

            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp Now</span>
              </a>
            ) : (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <strong>WhatsApp Concierge:</strong> Administrator can configure the official WhatsApp number in the Admin Dashboard under Contact Settings.
              </div>
            )}
          </div>

          {/* Google Maps Integration */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-3 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#0A192F]">Office Location (Google Maps)</h3>
            </div>
            {settings.googleMapsEmbedUrl ? (
              <iframe
                src={settings.googleMapsEmbedUrl}
                title="ILYAS TRAVEL AGENCY Location"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-56 flex-col items-center justify-center bg-[#F4F6F9] p-6 text-center text-xs text-slate-500">
                <MapPin className="h-8 w-8 text-[#B89225] mb-2" />
                <p className="font-semibold text-[#0A192F]">Google Maps Integration Ready</p>
                <p className="mt-1 max-w-xs">
                  Paste your official Google Maps Embed URL in the Admin Dashboard → Contact &amp; Site Settings to display your live interactive office map here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm space-y-5"
          >
            <h2 className="font-serif-display text-3xl font-bold text-[#0A192F]">
              Send Us a Message
            </h2>
            <p className="text-sm text-slate-600">
              All inquiries are saved directly to our support desk and reviewed promptly by a travel consultant.
            </p>

            {success && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-700">
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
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
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Topic</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                >
                  <option>Tour Package &amp; Booking Inquiry</option>
                  <option>Pakistan National Tours &amp; Transport</option>
                  <option>International Visa &amp; Country Tours</option>
                  <option>Airline Reservation Support</option>
                  <option>Private Jet Charter Quotation</option>
                  <option>Booking Modification / Cancellation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your preferred travel dates, destinations, passengers, or questions..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A192F] px-7 py-3.5 text-sm font-bold text-[#E6C86E] hover:bg-[#0F2442] transition cursor-pointer disabled:opacity-60"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span>Submit Inquiry</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
