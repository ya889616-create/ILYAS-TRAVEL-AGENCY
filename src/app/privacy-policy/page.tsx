import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | ILYAS TRAVEL AGENCY',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F4F6F9] min-h-screen py-14">
      <div className="mx-auto max-w-4xl px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <h1 className="font-serif-display text-4xl font-bold text-[#0A192F]">Privacy Policy</h1>
          <p className="text-sm text-slate-600">
            ILYAS TRAVEL AGENCY respects your privacy and safeguards personal information collected during tour reservations, visa consultations, and customer support inquiries.
          </p>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">1. Information We Collect</h2>
              <p>
                We collect traveler contact details (name, email, phone number, departure country), itinerary preferences, and booking references solely to fulfill your travel reservations and issue invoices.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">2. Payment Security</h2>
              <p>
                ILYAS TRAVEL AGENCY does not collect, process, or store raw credit or debit card numbers, CVV codes, or PINs on our servers. Card transactions are routed via tokenized payment gateway sessions, while Bank Transfer, JazzCash, and EasyPaisa payments store only your submitted transaction reference ID for verification.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">3. Third-Party Sharing</h2>
              <p>
                Necessary booking details are shared strictly with authorized airlines, licensed private jet operators, partner hotels, and embassy visa desks required to deliver your requested itinerary.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-lg text-[#0A192F]">4. Account Controls</h2>
              <p>
                Registered customers may update their personal profile details or request account review at any time via the Customer Dashboard or our Contact Us desk.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
