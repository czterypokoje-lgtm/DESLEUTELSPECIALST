import React from 'react';
import Image from 'next/image';

export default function TrustProfile() {
  return (
    <section className="bg-gray-50 py-16 border-y border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-brand-red font-bold uppercase tracking-wider text-sm mb-2">
              LOKALE EXPERTISE &amp; VERTROUWEN
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy mb-2">
              Ontmoet Berkan Acarol
            </h2>
            <p className="text-brand-red font-semibold text-base mb-4">
              Gecertificeerd Hoofdtechnicus van De Sleutelspecialist 24
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Wanneer u belt voor een slotenprobleem, krijgt u direct te maken met een specialist. Als hoofdtechnicus sta ik, Berkan Acarol, persoonlijk garant voor de kwaliteit van onze service. Met jarenlange actieve ervaring in de slotenmakerij, helpen wij u snel, veilig en ter plaatse naar binnen.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-gray-700">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>Gecertificeerd Expert:</strong> PKVW &amp; SKG erkend.</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>Ruime Ervaring:</strong> Jarenlange ervaring met alle soorten sloten en deuren.</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>Betrouwbaar &amp; Lokaal:</strong> Eerlijke, vooraf gecommuniceerde vaste prijzen zonder verrassingen.</span>
              </li>
            </ul>
            <div className="flex gap-4">
              <a href="tel:0850000000" className="bg-brand-navy hover:bg-brand-red text-white font-bold py-3 px-6 rounded-lg transition-colors">
                📞 Bel Direct: 085 000 0000
              </a>
            </div>
          </div>
          <div>
            <Image
              src="/images/team/berkan-acarol-autosleutelspecialist-utrecht.webp"
              alt="Berkan Acarol — Slotenmaker"
              width={600}
              height={400}
              className="w-full max-w-sm rounded-lg shadow-md border border-gray-200 object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
