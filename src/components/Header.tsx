import React from 'react';
import Link from 'next/link';
import { CITIES } from '@/config/cities';

const SERVICES = [
  { name: 'Sloten openen', slug: 'deur-openen' },
  { name: 'Sloten vervangen', slug: 'sloten-vervangen' },
  { name: 'Slot kapot', slug: 'sloten-vervangen' }, // maps to replace
  { name: 'Slot uitboren', slug: 'deur-openen' },
  { name: 'Inbraakpreventie advies', slug: 'inbraakschade' },
  { name: 'Noodafsluiting', slug: 'inbraakschade' },
  { name: 'Autosleutels', slug: 'autosleutels' },
  { name: 'Spoedservice slotenmaker', slug: 'deur-openen' },
];

export default function Header() {
  const topCities = CITIES.filter(c => c.priority === 'P1').slice(0, 10);

  return (
    <header className="w-full bg-[#0a1526] text-white z-50 sticky top-0 font-sans border-b border-white/10">
      {/* Top Bar */}
      <div className="hidden lg:flex w-full bg-[#050a14] py-2 px-4 justify-between items-center text-[13px] text-gray-300 font-medium">
        <div className="flex gap-6 items-center max-w-7xl mx-auto w-full px-4">
          <div className="flex gap-6 flex-1">
            <span className="flex items-center gap-2 text-brand-red">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m13 17 5-5-5-5M6 17l5-5-5-5"/></svg>
              <span className="text-gray-300">Binnen 25 min. op locatie</span>
            </span>
            <span className="flex items-center gap-2 text-brand-red">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span className="text-gray-300">24/7 bereikbaar</span>
            </span>
            <span className="text-gray-600">|</span>
            <a href="tel:0850000000" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              085 000 0000
            </a>
            <a href="mailto:info@desleutelspecialist24.nl" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              info@desleutelspecialist24.nl
            </a>
          </div>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-0 flex justify-between items-center h-[80px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-white text-[#0a1526] p-1.5 rounded flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight text-white leading-none">De Sleutelspecialist 24</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-0.5">Slotenmaker in heel Nederland</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center h-full gap-8">
          
          {/* Regio's Dropdown */}
          <div className="group h-full flex items-center relative">
            <button className="text-white font-bold hover:text-gray-300 h-full flex items-center gap-1">
              Regio's
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div className="absolute top-[80px] left-0 bg-[#112240] min-w-[280px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border-t-2 border-brand-red shadow-2xl py-2">
              {topCities.map(c => (
                <Link key={c.slug} href={`/werkgebied/${c.slug}`} className="block px-6 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                  Slotenmaker {c.city}
                </Link>
              ))}
              <div className="border-t border-white/10 mt-2 pt-2 px-6 pb-2">
                <Link href="/werkgebied" className="text-brand-red text-sm font-bold hover:underline">Alle regio's bekijken &rarr;</Link>
              </div>
            </div>
          </div>

          {/* Diensten Dropdown */}
          <div className="group h-full flex items-center relative">
            <button className="text-brand-red font-bold hover:text-red-400 h-full flex items-center gap-1 border-b-2 border-brand-red">
              Diensten
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div className="absolute top-[80px] left-0 bg-[#112240] min-w-[280px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border-t-2 border-brand-red shadow-2xl py-2">
              {SERVICES.map(s => (
                <Link key={s.name} href={`/diensten/${s.slug}`} className="block px-6 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/over-ons" className="text-white font-bold hover:text-gray-300 h-full flex items-center">
            Over ons
          </Link>
          <Link href="/contact" className="text-white font-bold hover:text-gray-300 h-full flex items-center">
            Offerte aanvragen
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Link href="/contact" className="bg-[#2ecc71] hover:bg-[#27ae60] text-white px-6 py-2.5 rounded text-sm font-bold flex items-center gap-2 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
            Prijs berekenen
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden text-white p-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </header>
  );
}
