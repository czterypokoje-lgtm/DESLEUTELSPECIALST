import React from 'react';
import InstantServiceMap from './InstantServiceMap';
import { CITIES } from '@/config/cities';
import Link from 'next/link';

export default function ServiceMapSection() {
  const topCities = CITIES.filter(c => c.priority === 'P1');
  
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-brand-navy mb-6">
              Direct Op Locatie in Uw Regio
            </h2>
            <p className="text-gray-600 mb-6">
              Onze mobiele bussen patrouilleren dagelijks in Midden-Nederland en de Randstad.
            </p>
            <p className="text-gray-600 mb-6">
              <strong>De Sleutelspecialist 24</strong> bedient een uitgebreid servicegebied vanuit onze hoofdlocatie in <strong>Utrecht</strong>. Of u nu buitengesloten bent in Amsterdam, een nieuw slot nodig heeft in Hilversum, of met inbraakschade staat in Amersfoort — wij komen direct naar u toe.
            </p>
            <p className="text-gray-600 mb-6">
              Dankzij onze geavanceerde GPS-gestuurde routeplanning zijn onze monteurs meestal binnen <strong>20 tot 60 minuten</strong> ter plaatse. Geen voorrijkosten en altijd 100% schadevrij geopend. Klik op uw regio voor lokale tarieven en aankomsttijden:
            </p>
            
            <ul className="grid grid-cols-2 gap-2 mt-4 text-sm font-semibold">
              {topCities.slice(0, 16).map(city => (
                <li key={city.slug}>
                  <Link href={`/werkgebied/${city.slug}`} className="text-brand-red hover:underline flex items-center gap-1">
                    <span className="text-gray-400">•</span> {city.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <InstantServiceMap />
          </div>
        </div>
      </div>
    </section>
  );
}
