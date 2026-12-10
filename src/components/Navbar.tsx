'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, ShieldCheck, UserCircle, X } from 'lucide-react';
import { useApp } from './AppProvider';

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t, user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/national-tours', label: t.nav.national },
    { href: '/international-tours', label: t.nav.international },
    { href: '/airlines', label: t.nav.airlines },
    { href: '/private-jets', label: t.nav.privateJets },
    { href: '/hotels', label: t.nav.hotels },
    { href: '/packages', label: t.nav.packages },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#D4AF37]/25 bg-[#0A192F]/95 text-white backdrop-blur-md shadow-lg">
      {/* Top utility strip */}
      <div className="border-b border-white/10 bg-[#06101f] px-4 py-1.5 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p className="truncate font-medium tracking-wide text-[#E6C86E]">
            {t.brandName} — {t.tagline}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/booking" className="hidden sm:inline-block hover:text-[#D4AF37] transition">
              {t.hero.ctaBook}
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#0F2442] px-2.5 py-0.5 text-[11px] font-semibold text-[#E6C86E] hover:bg-[#D4AF37] hover:text-[#0A192F] transition cursor-pointer"
              aria-label="Toggle Language"
            >
              <Globe className="h-3 w-3" />
              <span>{lang === 'en' ? 'اردو (UR)' : 'English (EN)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37] bg-gradient-to-br from-[#0F2442] to-[#06101f] text-[#D4AF37] font-serif-display text-lg font-bold shadow">
            IT
          </div>
          <div className="leading-tight">
            <span className="block font-serif-display text-base sm:text-lg font-bold tracking-wider text-white">
              ILYAS TRAVEL
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              AGENCY
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-2.5 py-2 text-[13px] font-medium transition whitespace-nowrap ${
                isActive(item.href)
                  ? 'bg-[#D4AF37]/15 text-[#E6C86E] border-b-2 border-[#D4AF37]'
                  : 'text-slate-200 hover:bg-white/5 hover:text-[#E6C86E]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Auth / Dashboard CTA */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/50 bg-[#0F2442] px-3 py-2 text-xs font-semibold text-[#E6C86E] hover:bg-[#D4AF37] hover:text-[#0A192F] transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{t.nav.admin}</span>
                </Link>
              )}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E] transition"
              >
                <UserCircle className="h-4 w-4" />
                <span>{user.fullName.split(' ')[0]}</span>
              </Link>
            </>
          ) : (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A192F] hover:bg-[#E6C86E] transition shadow-sm"
            >
              <UserCircle className="h-4 w-4" />
              <span>{t.nav.auth}</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          className="xl:hidden rounded-lg border border-white/15 p-2 text-slate-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#06101f] px-4 pb-5 pt-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? 'bg-[#D4AF37] text-[#0A192F] font-bold'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={user ? '/dashboard' : '/auth'}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#D4AF37] px-3 py-2.5 text-sm font-bold text-[#0A192F] text-center"
            >
              {user ? t.nav.dashboard : t.nav.auth}
            </Link>
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-[#D4AF37] px-3 py-2.5 text-sm font-bold text-[#E6C86E] text-center"
              >
                {t.nav.admin}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
