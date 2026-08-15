'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

type NavLink = {
  label: string;
  href: string;
  active?: boolean;
  caret?: boolean;
};

const navLinks: NavLink[] = [
  { label: 'HOME', href: '/', active: true },
  { label: 'SEARCH', href: '/search' },
  { label: 'LESO OCCUPATIONS', href: '/skilled-occupation' },
  { label: 'MORE', href: '/more', caret: true },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
      {/* ── Announcement bar ───────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0A2540] via-[#0077B6] to-[#0A2540] px-4 py-2.5 text-center text-[11px] font-medium tracking-wide text-white sm:text-xs">
        <span className="relative z-10 inline-flex items-center gap-1.5">
          <svg
            className="h-3.5 w-3.5 shrink-0 motion-safe:animate-[ring_2.4s_ease-in-out_infinite]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Call us on{' '}
          <a
            href="tel:1300896519"
            className="font-bold underline decoration-[#E8A33D]/70 underline-offset-2 transition-colors hover:text-[#E8A33D]"
          >
            1300&nbsp;896&nbsp;519
          </a>{' '}
          for expert consultation &amp; visa pathways.
        </span>
        {/* soft light sweep */}
        <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent motion-safe:animate-[sweep_5s_linear_infinite]" />
      </div>

      {/* ── Main bar ───────────────────────────────────────── */}
      <div className="relative border-b border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(242,249,255,0.9))] backdrop-blur-xl">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0077B6]">
            <span className="relative block h-12 w-36 sm:h-14 sm:w-48 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="EMC ANZSCO Search"
                fill
                sizes="(max-width: 640px) 144px, 192px"
                className="object-contain object-left"
                priority
              />
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden items-center gap-9 text-[11px] font-bold tracking-[0.12em] text-[#334155] lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0077B6]"
              >
                <span
                  className={
                    link.active
                      ? 'text-[#0077B6]'
                      : 'transition-colors duration-300 group-hover:text-[#0077B6]'
                  }
                >
                  {link.label}
                  {link.caret && ' \u25BE'}
                </span>

                {link.active ? (
                  <span className="absolute -bottom-0.5 left-1/2 flex -translate-x-1/2 items-center justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0077B6]" />
                    <span className="absolute h-1.5 w-1.5 rounded-full bg-[#0077B6]/50 motion-safe:animate-ping" />
                  </span>
                ) : (
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-gradient-to-r from-[#0077B6] to-[#00B4D8] transition-all duration-300 ease-out group-hover:w-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA */}
       <Link
  href="/appointment"
  className="appointment-cta"
>
  <span className="appointment-cta-overlay" />

  <span className="appointment-cta-ring" />

  <span className="appointment-cta-content">
    Schedule Appointment
    <span className="appointment-cta-arrow">→</span>
  </span>
</Link>

          <button
            type="button"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-[#0077B6]/40 hover:text-[#0077B6] lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-lg lg:hidden">
            <nav className="flex flex-col gap-2 text-sm font-semibold tracking-[0.12em] text-slate-700">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 transition ${
                    link.active ? 'bg-[#0077B6]/8 text-[#0077B6]' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  {link.label}{link.caret ? ' ▾' : ''}
                </Link>
              ))}
            </nav>

            <Link
              href="/appointment"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0077B6] to-[#00B4D8] px-5 py-3 text-xs font-bold text-white shadow-[0_8px_24px_-8px_rgba(0,119,182,0.55)]"
            >
              Schedule Appointment
              <span>→</span>
            </Link>
          </div>
        )}

        {/* ── Signature: animated migration journey line ──── */}
        <div className="relative h-6 w-full" aria-hidden="true">
          {/* thin dashed line, vertically centered */}
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 overflow-hidden bg-[#0A2540]/[0.06]">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,#0077B6_0px,#0077B6_5px,transparent_5px,transparent_12px)] opacity-25" />
          </div>
          {/* plane travels along its own unclipped track so it's never cut off */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 motion-safe:animate-[fly_11s_linear_infinite] motion-reduce:hidden">
            <svg className="h-3.5 w-3.5 rotate-90 text-[#0077B6] drop-shadow-[0_1px_1px_rgba(0,119,182,0.35)]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-3 2v1.5l4.5-1.5 4.5 1.5V21l-3-2v-5.5l8 2.5z" />
            </svg>
          </div>
        </div>
      </div>

    </header>
  );
}
