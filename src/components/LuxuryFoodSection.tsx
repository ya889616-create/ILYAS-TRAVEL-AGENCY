'use client';

import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import type { FoodItem } from '@/types/travel';
import { useApp } from './AppProvider';

export function LuxuryFoodSection({ items }: { items: FoodItem[] }) {
  const { t } = useApp();

  return (
    <section className="bg-[#F4F6F9] py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-3 py-1 text-xs font-bold tracking-wider text-[#D4AF37] uppercase">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Inflight & Tour Dining
            </span>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
              {t.sections.foodTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">{t.sections.foodSub}</p>
          </div>
          <p className="rounded-lg border border-[#D4AF37]/40 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900 max-w-md">
            Note: Actual catering, dish availability, and meal service depend on the operating airline, private jet aircraft, flight route, and selected tour package.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="luxury-card overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-36 overflow-hidden bg-[#0A192F]">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0A192F]/85 px-2.5 py-0.5 text-[10px] font-bold text-[#E6C86E]">
                  {item.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#0A192F]">{item.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
                <p className="mt-2 text-[11px] font-medium text-[#B89225]">{item.availabilityNote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
