import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Compass, Globe2, Plane, ShieldCheck, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | ILYAS TRAVEL AGENCY',
  description:
    'Learn about ILYAS TRAVEL AGENCY — premier national tours across Pakistan, 10 luxury international destinations, airline partnerships, and private jet charters.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#F4F6F9] min-h-screen">
      <section className="bg-[#0A192F] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-block rounded-full border border-[#D4AF37]/50 bg-[#06101f] px-4 py-1 text-xs font-bold tracking-widest text-[#E6C86E] uppercase">
            Who We Are
          </span>
          <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-bold">
            About ILYAS TRAVEL AGENCY
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Explore the World, Travel Without Limits. We architect seamless, luxury national expeditions across Pakistan and curated journeys to the world’s most coveted destinations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 space-y-12">
        <div className="grid gap-8 lg:grid-cols-2 items-center rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm">
          <div>
            <h2 className="font-serif-display text-3xl font-bold text-[#0A192F]">
              Our Mission &amp; Craftsmanship
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              ILYAS TRAVEL AGENCY bridges Pakistan’s extraordinary mountain, coastal, and heritage treasures with seamless international travel. Whether guiding families through Hunza, Skardu, and Deosai in chauffeur-driven Grand Cabins or coordinating 27-day Royal Luxury European and Middle Eastern expeditions, we combine local expertise with global five-star standards.
            </p>
            <p className="mt-3 text-slate-600 leading-relaxed">
              We operate with strict transparency: indicative airline estimates, clear package exclusions, licensed charter confirmations for private aviation, and tokenized payment processing without storing sensitive card data.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#0A192F] h-72">
            <img
              src="/images/hotel-luxury.jpg"
              alt="ILYAS TRAVEL AGENCY Luxury Hospitality"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Compass, title: '15 Pakistan Destinations', desc: 'From Gilgit-Baltistan peaks to Gwadar coast with AC fleet transport.' },
            { icon: Globe2, title: '10 Global Countries', desc: 'Departures from Islamabad, Lahore & Karachi with visa file assistance.' },
            { icon: Plane, title: 'Airlines & Private Jets', desc: '7 international airline partners and 5 private jet charter tiers.' },
            { icon: ShieldCheck, title: 'Verified Concierge', desc: 'Admin-verified bookings, transparent invoices, and 24/7 traveler support.' },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A192F] text-[#D4AF37] mb-4">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-[#0A192F]">{card.title}</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#0A192F] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Award className="h-12 w-12 text-[#D4AF37] shrink-0" />
            <div>
              <h3 className="font-serif-display text-2xl font-bold">Plan With Confidence</h3>
              <p className="text-sm text-slate-300 mt-1">
                Ready to reserve a bespoke family trip, corporate charter, or spiritual Umrah journey?
              </p>
            </div>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/booking"
              className="rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E]"
            >
              Book Now
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/25 px-6 py-3 text-xs font-bold text-white hover:bg-white/10"
            >
              <Users className="inline h-3.5 w-3.5 mr-1" /> Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
