import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { CITIES } from '@/config/cities';
import InstantServiceMap from '@/components/InstantServiceMap';

export const metadata: Metadata = {
  title: 'Ons Werkgebied | Slotenmaker in Alle Regio\'s',
  description: 'De Sleutelspecialist 24 is actief in heel Nederland. Bekijk hier alle steden en regio\'s waar wij binnen 30 minuten ter plaatse kunnen zijn.',
};

export default function WerkgebiedIndexPage() {
  // Sort cities alphabetically for the index
  const sortedCities = [...CITIES].sort((a, b) => a.city.localeCompare(b.city));

  return (
    <main>
      <div className="bg-[#0a1526] text-white py-16 border-b-[6px] border-brand-red">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Ons Werkgebied</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
            Snel ter plaatse in uw eigen regio. Vind uw stad hieronder en zie direct onze lokale beschikbaarheid en aanrijtijden.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-extrabold text-brand-navy mb-4">
                Altijd in de buurt
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Onze mobiele servicewagens patrouilleren dagelijks strategisch door heel Nederland. Door onze efficiënte routeplanning garanderen we snelle aanrijtijden. Waar u zich ook bevindt, een professionele slotenmaker is altijd dichtbij.
              </p>
              <ul className="space-y-2 text-brand-navy font-semibold">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 24/7 Mobiele Pechhulp
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Gemiddeld 30 minuten aanrijtijd
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Geen landelijk callcenter, lokaal vakmanschap
                </li>
              </ul>
            </div>
            <div>
              <InstantServiceMap />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-brand-navy mb-6">Alle Steden en Regio's (A-Z)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {sortedCities.map((city) => (
              <Link 
                key={city.slug} 
                href={`/werkgebied/${city.slug}`}
                className="bg-gray-50 hover:bg-brand-red hover:text-white text-brand-navy p-3 rounded-lg text-sm font-semibold transition-colors border border-gray-100 flex items-center justify-between group"
              >
                <span>{city.city}</span>
                <span className="text-gray-400 group-hover:text-white">›</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
