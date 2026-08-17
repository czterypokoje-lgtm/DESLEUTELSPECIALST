import React from 'react';
import Link from 'next/link';
import { CITIES } from '@/config/cities';

export default function Footer() {
  const topCities = CITIES.filter(c => c.priority === 'P1').slice(0, 10);
  const secondaryCities = CITIES.filter(c => c.priority === 'P2').slice(0, 10);

  return (
    <footer className="bg-[#0a1526] text-white pt-16 pb-8 border-t-[6px] border-brand-red">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand & Info */}
        <div>
          <Link href="/" className="flex items-center gap-3 mb-6">
            <div className="bg-white text-[#0a1526] p-1.5 rounded flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white leading-none">De Sleutelspecialist 24</span>
            </div>
          </Link>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Uw betrouwbare en erkende slotenmaker. Wij zijn 24/7 bereikbaar in heel Nederland. Vaste prijzen vooraf, 100% schadevrij openen en altijd snel ter plaatse.
          </p>
          <div className="space-y-3 text-sm text-gray-300">
            <a href="tel:0850000000" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              085 000 0000 (24/7 bereikbaar)
            </a>
            <a href="mailto:info@desleutelspecialist24.nl" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              info@desleutelspecialist24.nl
            </a>
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              Hoofdstraat 1, 1011 AA Amsterdam
            </div>
          </div>
        </div>

        {/* Diensten Menu */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2">Diensten</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/diensten/deur-openen" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Sloten openen</Link></li>
            <li><Link href="/diensten/sloten-vervangen" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Sloten vervangen</Link></li>
            <li><Link href="/diensten/sloten-vervangen" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Slot kapot</Link></li>
            <li><Link href="/diensten/deur-openen" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Slot uitboren</Link></li>
            <li><Link href="/diensten/inbraakschade" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Inbraakpreventie advies</Link></li>
            <li><Link href="/diensten/inbraakschade" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Noodafsluiting</Link></li>
            <li><Link href="/diensten/autosleutels" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-red">›</span> Autosleutels</Link></li>
          </ul>
        </div>

        {/* Regio's (Top) Menu */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2">Top Regio's</h3>
          <ul className="space-y-3 text-sm">
            {topCities.map(c => (
              <li key={c.slug}>
                <Link href={`/werkgebied/${c.slug}`} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-brand-red">›</span> Slotenmaker {c.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Regio's (Sec) Menu */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2">Meer Regio's</h3>
          <ul className="space-y-3 text-sm">
            {secondaryCities.map(c => (
              <li key={c.slug}>
                <Link href={`/werkgebied/${c.slug}`} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-brand-red">›</span> Slotenmaker {c.city}
                </Link>
              </li>
            ))}
            <li><Link href="/werkgebied" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 font-bold"><span className="text-brand-red">›</span> Alle regio's...</Link></li>
          </ul>
        </div>

      </div>
      
      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} De Sleutelspecialist 24. Alle rechten voorbehouden.</p>
        <div className="flex gap-4">
          <Link href="/privacybeleid" className="hover:text-white transition-colors">Privacybeleid</Link>
          <Link href="/algemene-voorwaarden" className="hover:text-white transition-colors">Algemene Voorwaarden</Link>
          <Link href="/over-ons" className="hover:text-white transition-colors">Over ons</Link>
        </div>
      </div>
    </footer>
  );
}
