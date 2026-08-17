import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Autosleutels & Contactslot Vervangen | De Sleutelspecialist 24",
  description: "Autosleutel afgebroken in het contactslot? Of autosleutel kwijt? Wij repareren contactsloten op locatie of maken een nieuwe autosleutel. Direct hulp.",
};

export default function AutosleutelsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Automotive Locksmith",
    "provider": {
      "@type": "LocalBusiness",
      "name": "De Sleutelspecialist 24"
    },
    "description": "Reparatie en vervanging van contactsloten voor auto's, en het schadevrij openen van autodeuren."
  };

  const content = (
    <>
      <h2>Problemen met uw Autosleutel of Contactslot?</h2>
      <p>
        Het overkomt veel automobilisten: u wilt de auto starten en plotseling draait de sleutel niet meer in het contactslot, of u breekt de sleutel af. Soms laat u de sleutels in de auto liggen en valt de deur in het slot. Wij begrijpen dat u de auto snel weer nodig heeft. De Sleutelspecialist 24 biedt daarom gespecialiseerde automotive slotenservices direct op locatie.
      </p>
      
      <h3>Contactslot Reparatie en Vervanging</h3>
      <p>
        Een haperend contactslot is een veelvoorkomend probleem (bijvoorbeeld bij Volkswagen, Opel of Peugeot). Meestal komt dit door slijtage aan de plaatjes in de cilinder. 
      </p>
      <ul>
        <li><strong>Reparatie op locatie:</strong> Vaak kunnen wij het contactslot ter plekke demonteren, reviseren en weer monteren, zodat u uw originele sleutel kunt blijven gebruiken.</li>
        <li><strong>Nieuw contactslot:</strong> Als reparatie niet mogelijk is, monteren wij een nieuw contactslot.</li>
      </ul>

      <h3>Autodeur Schadevrij Openen</h3>
      <p>
        Ligt uw sleutel op de achterbank en zitten de deuren op slot? Geen ruit inslaan! Wij beschikken over speciaal autodeur gereedschap (Lishi tools) om het slot van uw auto schadevrij te manipuleren. Binnen no-time hebben wij de autodeur open. We werken netjes en garanderen 0% lakschade.
      </p>

      <h3>Sleutel Afgebroken?</h3>
      <p>
        Als er een stukje van uw sleutel is vast komen te zitten in het portierslot of contactslot, is het sterk af te raden om deze er zelf met een tangetje uit te trekken. Vaak duwt u de sleutel daarmee juist dieper vast of beschadigt u het binnenwerk van het slot. Onze monteurs hebben speciale extractors om de afgebroken sleutel veilig en snel te verwijderen.
      </p>

      <h3>Let Op: Wij programmeren GEEN nieuwe transponders</h3>
      <p>
        <em>Belangrijk:</em> Wij helpen u weer de weg op bij een vastgelopen contactslot of dichte deur, maar wij programmeren geen volledig nieuwe autosleutels/chips in indien u <em>alle</em> sleutels kwijt bent. Wij adviseren hiervoor uw merkdealer of een specifieke autodiagnose-specialist te raadplegen.
      </p>
    </>
  );

  return (
    <ServicePageTemplate
      title="Autosleutels & Contactsloten"
      description="Contactslot vast, sleutel afgebroken of autodeur op slot? Wij helpen u direct op locatie schadevrij op weg."
      schema={schema}
      content={content}
    />
  );
}
