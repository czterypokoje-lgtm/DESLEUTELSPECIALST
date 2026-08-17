import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Inbraakschade Herstel & Noodafsluiting | De Sleutelspecialist 24",
  description: "Ingebroken? Wij herstellen direct de inbraakschade en plaatsen een noodafsluiting of nieuwe SKG sloten. 24/7 bereikbaar voor spoedhulp.",
};

export default function InbraakschadePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Burglary Damage Repair",
    "provider": {
      "@type": "LocalBusiness",
      "name": "De Sleutelspecialist 24"
    },
    "description": "Herstel van inbraakschade en het plaatsen van noodafsluitingen na een inbraak."
  };

  const content = (
    <>
      <h2>Inbraakschade snel en veilig hersteld</h2>
      <p>
        Een inbraak of een poging daartoe is een ingrijpende ervaring. Naast de schrik wordt u vaak achtergelaten met een kapot slot, een geforceerde deur of een ingetikt raam. Het is van cruciaal belang dat uw woning zo snel mogelijk weer veilig kan worden afgesloten. De Sleutelspecialist 24 biedt een 24/7 noodservice voor het herstellen van inbraakschade.
      </p>
      
      <h3>Directe Hulp na Inbraak</h3>
      <p>
        Als u ons belt na een inbraak, komen wij met de hoogste prioriteit naar u toe (binnen 30 minuten). Onze eerste zorg is het veiligstellen van de woning. Wij beoordelen de schade en bespreken de mogelijkheden met u. Indien het slot onherstelbaar beschadigd is, plaatsen we direct nieuwe <strong>SKG*** gecertificeerde cilinders</strong> en veiligheidsbeslag.
      </p>

      <h3>Noodafsluiting</h3>
      <p>
        Soms is de schade aan de deur of het kozijn zo groot dat een nieuw slot niet direct geplaatst kan worden. In dat geval brengen wij een degelijke, tijdelijke <strong>noodafsluiting</strong> aan. Hierdoor kunt u toch met een gerust hart de nacht in of uw woning verlaten. Vervolgens plannen we op korte termijn een vervolgafspraak in voor definitief herstel.
      </p>

      <h3>Inbraakpreventie & Advies</h3>
      <p>
        Voorkomen is beter dan genezen. Tijdens of na het herstellen van de schade geven wij u graag vrijblijvend advies over het verbeteren van de inbraakbeveiliging van uw woning. We kijken onder andere naar:
      </p>
      <ul>
        <li>De kwaliteit van de huidige cilinders (kerntrekbeveiliging)</li>
        <li>Het toevoegen van anti-inbraakstrips</li>
        <li>De plaatsing van raamsluitingen en schuifpui-beveiliging</li>
        <li>Het installeren van een robuuste meerpuntsluiting</li>
      </ul>
      
      <p>
        Zorg dat inbrekers uw huis in de toekomst overslaan. Neem direct contact op voor noodhulp of een preventie-advies op maat.
      </p>
    </>
  );

  return (
    <ServicePageTemplate
      title="Inbraakschade Herstel"
      description="Direct herstel van geforceerde deuren en kapotte sloten na een inbraak. 24/7 noodhulp met SKG-certificering."
      schema={schema}
      content={content}
    />
  );
}
