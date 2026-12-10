'use client';

import React from 'react';
import { Printer, X } from 'lucide-react';
import type { Booking, SiteSettings } from '@/types/travel';
import { formatPkr } from '@/lib/format';

export function InvoiceModal({
  booking,
  settings,
  onClose,
}: {
  booking: Booking;
  settings: SiteSettings;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl text-slate-900">
        <div className="no-print flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
          <h2 className="font-serif-display text-2xl font-bold text-[#0A192F]">
            Official Travel Booking Invoice
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A192F] px-4 py-2 text-xs font-bold text-[#E6C86E] cursor-pointer"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Close Invoice"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Body */}
        <div className="space-y-5 text-sm">
          <div className="flex flex-wrap justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h3 className="font-serif-display text-xl font-bold text-[#0A192F]">{settings.companyName}</h3>
              <p className="text-xs text-[#B89225] font-semibold">{settings.tagline}</p>
              <p className="text-xs text-slate-500 mt-1">{settings.officeAddress}</p>
              <p className="text-xs text-slate-500">{settings.phone} • {settings.email}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase font-bold">Invoice Reference</p>
              <p className="text-lg font-extrabold text-[#0A192F]">{booking.bookingRef}</p>
              <p className="text-xs text-slate-500">Issued: {booking.createdAt.slice(0, 10)}</p>
              <p className="mt-1 inline-block rounded-full bg-[#F4F6F9] px-2.5 py-0.5 text-xs font-bold uppercase text-[#0A192F]">
                Booking: {booking.status} • Payment: {booking.paymentStatus}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 bg-[#F4F6F9] rounded-xl p-4 text-xs">
            <div>
              <p className="font-bold text-[#0A192F] uppercase mb-1">Traveler Details</p>
              <p><strong>Name:</strong> {booking.fullName}</p>
              <p><strong>Email:</strong> {booking.email}</p>
              <p><strong>Phone:</strong> {booking.phone}</p>
              <p><strong>Origin Country:</strong> {booking.country}</p>
            </div>
            <div>
              <p className="font-bold text-[#0A192F] uppercase mb-1">Itinerary Summary</p>
              <p><strong>Destination:</strong> {booking.destination}</p>
              <p><strong>Dates:</strong> {booking.travelDate} to {booking.returnDate}</p>
              <p><strong>Passengers:</strong> {booking.passengers}</p>
              <p><strong>Category:</strong> {booking.bookingType.toUpperCase()}</p>
            </div>
          </div>

          <div className="space-y-1.5 text-xs border-b border-slate-200 pb-4">
            {booking.packageSelection && <p><strong>Package:</strong> {booking.packageSelection}</p>}
            {booking.airlineOrJetSelection && <p><strong>Air / Charter:</strong> {booking.airlineOrJetSelection}</p>}
            {booking.transportSelection && <p><strong>Ground Transport:</strong> {booking.transportSelection}</p>}
            {booking.accommodationSelection && <p><strong>Accommodation:</strong> {booking.accommodationSelection}</p>}
            {booking.foodPreference && <p><strong>Dining Preference:</strong> {booking.foodPreference}</p>}
            {booking.specialRequests && <p><strong>Special Requests:</strong> {booking.specialRequests}</p>}
          </div>

          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2 text-slate-600">Base Package / Tour Cost</td>
                <td className="py-2 text-right font-semibold">{formatPkr(booking.packagePricePkr)}</td>
              </tr>
              <tr>
                <td className="py-2 text-slate-600">Additional Services (Hotel / Transport / Air)</td>
                <td className="py-2 text-right font-semibold">{formatPkr(booking.additionalServicesPkr)}</td>
              </tr>
              <tr>
                <td className="py-2 text-slate-600">Taxes &amp; Agency Service Fees</td>
                <td className="py-2 text-right font-semibold">{formatPkr(booking.taxesAndFeesPkr)}</td>
              </tr>
              <tr className="font-extrabold text-base text-[#0A192F]">
                <td className="py-2.5">Total Quotation</td>
                <td className="py-2.5 text-right">{formatPkr(booking.totalPricePkr)}</td>
              </tr>
              <tr className="text-emerald-700 font-semibold">
                <td className="py-2">Advance / Paid Amount ({booking.paymentMethod || 'Pending'})</td>
                <td className="py-2 text-right">{formatPkr(booking.advancePaymentPkr)}</td>
              </tr>
              <tr className="font-bold text-amber-800">
                <td className="py-2">Remaining Balance Due</td>
                <td className="py-2 text-right">{formatPkr(booking.remainingBalancePkr)}</td>
              </tr>
            </tbody>
          </table>

          {booking.paymentReference && (
            <p className="text-xs text-slate-500">
              <strong>Payment Reference:</strong> {booking.paymentReference}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
