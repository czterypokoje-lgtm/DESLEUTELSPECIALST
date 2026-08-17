import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacybeleid | De Sleutelspecialist 24',
  description: 'Lees hier hoe De Sleutelspecialist 24 omgaat met uw persoonsgegevens in ons privacybeleid.',
};

export default function PrivacybeleidPage() {
  return (
    <main>
      <div className="bg-[#0a1526] text-white py-16 border-b-[6px] border-brand-red">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Privacybeleid</h1>
          <p className="text-lg text-gray-300">
            Laatst bijgewerkt op 12 Augustus 2026
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-blue">
          <h2>1. Persoonsgegevens die wij verwerken</h2>
          <p>
            De Sleutelspecialist 24 verwerkt uw persoonsgegevens doordat u gebruik maakt van onze diensten en/of omdat u deze zelf aan ons verstrekt. Hieronder vindt u een overzicht van de persoonsgegevens die wij verwerken:
          </p>
          <ul>
            <li>Voor- en achternaam</li>
            <li>Adresgegevens</li>
            <li>Telefoonnummer</li>
            <li>E-mailadres</li>
            <li>Locatiegegevens (tijdens noodhulp)</li>
          </ul>

          <h2>2. Met welk doel wij persoonsgegevens verwerken</h2>
          <p>
            Wij verwerken uw persoonsgegevens voor de volgende doelen:
          </p>
          <ul>
            <li>Om goederen en diensten bij u af te leveren (bijvoorbeeld het openen van uw deur of vervangen van sloten).</li>
            <li>U te kunnen bellen of e-mailen indien dit nodig is om onze dienstverlening uit te kunnen voeren.</li>
            <li>Het afhandelen van uw betaling.</li>
          </ul>

          <h2>3. Hoe lang we persoonsgegevens bewaren</h2>
          <p>
            De Sleutelspecialist 24 bewaart uw persoonsgegevens niet langer dan strikt nodig is om de doelen te realiseren waarvoor uw gegevens worden verzameld. Wij hanteren de wettelijke bewaartermijnen voor administratieve gegevens (zoals facturen).
          </p>

          <h2>4. Delen van persoonsgegevens met derden</h2>
          <p>
            De Sleutelspecialist 24 verkoopt uw gegevens niet aan derden en verstrekt deze uitsluitend indien dit nodig is voor de uitvoering van onze overeenkomst met u of om te voldoen aan een wettelijke verplichting. Met bedrijven die uw gegevens verwerken in onze opdracht, sluiten wij een verwerkersovereenkomst.
          </p>

          <h2>5. Cookies, of vergelijkbare technieken</h2>
          <p>
            De Sleutelspecialist 24 gebruikt alleen technische en functionele cookies, en analytische cookies die geen inbreuk maken op uw privacy. Een cookie is een klein tekstbestand dat bij het eerste bezoek aan deze website wordt opgeslagen op uw computer, tablet of smartphone.
          </p>
          
          <h2>6. Gegevens inzien, aanpassen of verwijderen</h2>
          <p>
            U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te verwijderen. Daarnaast heeft u het recht om uw eventuele toestemming voor de gegevensverwerking in te trekken of bezwaar te maken tegen de verwerking van uw persoonsgegevens door ons.
          </p>
          <p>
            U kunt een verzoek tot inzage, correctie of verwijdering sturen naar <strong>info@desleutelspecialist24.nl</strong>. Wij reageren zo snel mogelijk op uw verzoek.
          </p>
        </div>
      </section>
    </main>
  );
}
