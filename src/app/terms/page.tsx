import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions | ILYAS TRAVEL AGENCY',
};

export default function TermsPage() {
  return (
    <div className="bg-[#F4F6F9] min-h-screen py-14">
      <div className="mx-auto max-w-4xl px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <h1 className="font-serif-display text-4xl font-bold text-[#0A192F]">Terms and Conditions</h1>
          <p className="text-sm text-slate-600">
            By submitting a booking request or utilizing services on ILYAS TRAVEL AGENCY, you agree to the following booking, pricing, and operational terms.
          </p>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">1. Indicative Pricing &amp; Final Quotations</h2>
              <p>
                Displayed package rates, international airline fare estimates, and private jet charter prices are indicative starting estimates. Final confirmed quotations depend on live seat inventory, seasonal hotel availability, fuel surcharges, visa fees, and licensed operator confirmations.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">2. Airline &amp; Private Jet Bookings</h2>
              <p>
                No airline ticket or private jet charter is confirmed until verified by an authorized ILYAS TRAVEL AGENCY representative and issued with an official airline PNR or signed charter operator agreement.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">3. Visa &amp; Travel Documentation</h2>
              <p>
                While our visa desk provides guidance and document preparation for international tours from Pakistan, visa approval remains solely at the discretion of the respective embassy or immigration authority. Travelers must ensure passports carry at least 6 months validity beyond return dates.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">4. Tour Flexibility &amp; Conduct</h2>
              <p>
                Guests on multi-day tours may freely choose to participate in scheduled guided sightseeing or rest at their hotel. Respect for local laws, mountain safety directives, and carrier baggage rules is mandatory.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
