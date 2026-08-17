import React from 'react';
import TrustProfile from '@/components/TrustProfile';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Over Ons | De Sleutelspecialist 24',
  description: 'Lees meer over De Sleutelspecialist 24, uw betrouwbare en erkende slotenmaker in Nederland. Transparante prijzen, 24/7 bereikbaar, 100% schadevrij openen.',
};

export default function OverOnsPage() {
  return (
    <main>
      <div className="bg-[#0a1526] text-white py-16 border-b-[6px] border-brand-red">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Over De Sleutelspecialist 24</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
            Uw Lokale en Betrouwbare Slotenmaker in Nederland. Geen callcenters, maar direct contact met de monteur.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-lg prose-blue">
          <h2>Wie zijn wij?</h2>
          <p>
            De Sleutelspecialist 24 is een modern en betrouwbaar slotenmakersbedrijf dat landelijke dekking combineert met een lokale, persoonlijke aanpak. In een markt die helaas vaak wordt geteisterd door onbetrouwbare partijen en dure callcenters, onderscheiden wij ons door transparantie, eerlijkheid en vakmanschap.
          </p>
          <p>
            Wanneer u ons belt, krijgt u direct een deskundige aan de lijn die u direct vertelt waar u aan toe bent. Geen verborgen voorrijkosten of vage uurtarieven, maar een duidelijke, vaste prijs vooraf. Wel zo eerlijk.
          </p>

          <h2>Onze Kernwaarden</h2>
          <ul>
            <li><strong>Transparantie:</strong> Altijd een vaste, eerlijke prijsopgave vooraf.</li>
            <li><strong>Snelheid:</strong> Dankzij ons netwerk van monteurs en GPS-planning zijn we vaak binnen 30 minuten ter plaatse.</li>
            <li><strong>Kwaliteit:</strong> Wij openen deuren 95% van de tijd schadevrij. Moet er toch een slot vervangen worden? Dan gebruiken we uitsluitend SKG-gecertificeerd materiaal.</li>
            <li><strong>24/7 Service:</strong> Slotenproblemen houden zich niet aan kantoortijden. Daarom zijn onze monteurs dag en nacht, 7 dagen per week oproepbaar.</li>
          </ul>

          <h2>Certificering en Veiligheid</h2>
          <p>
            Wij hechten veel waarde aan veiligheid. Daarom zijn onze monteurs opgeleid volgens de hoogste normen en werken we uitsluitend met hang- en sluitwerk dat is voorzien van het SKG** of SKG*** keurmerk en voldoet aan de eisen van het Politiekeurmerk Veilig Wonen (PKVW). Dit garandeert dat uw woning of bedrijf optimaal beveiligd is tegen inbraak.
          </p>
        </div>
      </section>

      <TrustProfile />
    </main>
  );
}
