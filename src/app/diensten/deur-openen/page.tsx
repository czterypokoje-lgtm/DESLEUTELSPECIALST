import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Deur Openen Zonder Sleutel | De Sleutelspecialist 24",
  description: "Buitengesloten? Wij openen uw deur schadevrij. Binnen 30 minuten ter plaatse in de regio. Vaste prijs vooraf. Bel direct onze 24/7 spoedservice.",
};

export default function DeurOpenenPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Emergency Locksmith Service",
    "provider": {
      "@type": "LocalBusiness",
      "name": "De Sleutelspecialist 24"
    },
    "areaServed": {
      "@type": "City",
      "name": "Amsterdam"
    },
    "description": "Buitengesloten of sleutel kwijt? Wij openen uw deur schadevrij, snel en vakkundig. 24/7 Noodhulp."
  };

  const content = (
    <>
      <h2>Buitengesloten? Geen paniek!</h2>
      <p>
        Het overkomt de besten: u trekt de deur achter u dicht en de sleutel ligt nog binnen. Of erger nog, de sleutel is afgebroken in het slot. Buitengesloten zijn is vervelend, maar De Sleutelspecialist 24 staat voor u klaar. Onze ervaren monteurs zijn 24/7 onderweg en garanderen dat we binnen 30 minuten bij u op de stoep staan.
      </p>
      
      <h3>Hoe wij uw deur schadevrij openen</h3>
      <p>
        Wanneer uw deur enkel is dichtgewaaid (in het slot is gevallen), kunnen wij in 99% van de gevallen de deur openen <strong>zonder enige schade</strong> aan uw slot of deur aan te brengen. Wij gebruiken hiervoor gespecialiseerd gereedschap en technieken (zoals flipperen of hengelen).
      </p>
      <p>
        Is uw deur stevig op slot gedraaid, of is het slot zelf defect? Dan moeten we mogelijk de cilinder uitboren. In dat geval plaatsen we direct, in overleg met u en voor een vaste, afgesproken prijs, een nieuw SKG-gecertificeerd cilinderslot zodat u weer veilig afgesloten bent.
      </p>

      <h3>Waarom kiezen voor ons?</h3>
      <ul>
        <li><strong>Snelheid:</strong> We zijn altijd binnen 30 minuten ter plaatse.</li>
        <li><strong>Eerlijkheid:</strong> Bij ons altijd een vaste prijs vooraf. U komt nooit voor verrassingen te staan.</li>
        <li><strong>Lokaal:</strong> Geen anoniem landelijk callcenter. U belt direct met een lokale specialist.</li>
      </ul>
      
      <h3>Veelgestelde Vragen</h3>
      <div className="space-y-4 mt-6">
        <div>
          <h4 className="font-bold">Wat kost het om een deur te laten openen?</h4>
          <p>De kosten hangen af van het tijdstip (dag, avond of nacht/weekend) en de staat van het slot. Wij geven <strong>altijd</strong> telefonisch of aan de deur een exacte prijsopgave voordat we beginnen.</p>
        </div>
        <div>
          <h4 className="font-bold">Kan ik pinnen bij de monteur?</h4>
          <p>Ja, al onze monteurs hebben een mobiel pinapparaat bij zich. U kunt veilig en makkelijk pinnen.</p>
        </div>
      </div>
    </>
  );

  return (
    <ServicePageTemplate
      title="Deur Openen Zonder Sleutel"
      description="Buitengesloten? Wij openen uw deur schadevrij. Binnen 30 minuten ter plaatse. 24/7 Spoedservice."
      schema={schema}
      content={content}
    />
  );
}
