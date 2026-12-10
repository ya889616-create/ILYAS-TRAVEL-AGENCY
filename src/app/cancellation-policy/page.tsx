import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cancellation and Refund Policy | ILYAS TRAVEL AGENCY',
};

export default function CancellationPolicyPage() {
  return (
    <div className="bg-[#F4F6F9] min-h-screen py-14">
      <div className="mx-auto max-w-4xl px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <h1 className="font-serif-display text-4xl font-bold text-[#0A192F]">
            Cancellation and Refund Policy
          </h1>
          <p className="text-sm text-slate-600">
            ILYAS TRAVEL AGENCY strives to keep cancellations fair and transparent across national tours, international packages, transport, hotels, airlines, and private charters.
          </p>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">1. Standard Tour Packages (National &amp; International)</h2>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li><strong>30+ days before departure:</strong> Full refund of advance deposit minus non-refundable third-party visa/admin fees.</li>
                <li><strong>15–29 days before departure:</strong> 50% of package amount refundable (subject to hotel &amp; supplier retention).</li>
                <li><strong>Less than 14 days before departure:</strong> Non-refundable due to confirmed hotel &amp; transport allocations, though date rescheduling may be offered where suppliers permit.</li>
              </ul>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">2. Airlines &amp; Private Jet Charters</h2>
              <p>
                Commercial airline refunds and date changes strictly follow the fare rules of the issuing carrier (Qatar Airways, PIA, Emirates, Etihad, Turkish, Saudia, British Airways). Private jet charter cancellations are governed by the licensed operator’s charter contract.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">3. How to Request Cancellation</h2>
              <p>
                Signed-in customers can submit cancellation requests directly from their{' '}
                <Link href="/dashboard" className="font-bold text-[#B89225] underline">
                  Customer Dashboard
                </Link>
                . Approved refunds are processed within 7–14 business days to the original payment channel.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
