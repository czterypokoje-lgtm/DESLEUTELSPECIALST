import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sloten Vervangen & Plaatsen | De Sleutelspecialist 24",
  description: "Wilt u nieuwe sloten plaatsen? Wij vervangen uw oude sloten door veilige SKG*** cilinders met anti-kerntrekbeveiliging. Direct een afspraak.",
};

export default function SlotenVervangenPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Lock Installation and Replacement",
    "provider": {
      "@type": "LocalBusiness",
      "name": "De Sleutelspecialist 24"
    },
    "areaServed": {
      "@type": "City",
      "name": "Amsterdam"
    },
    "description": "Sloten vervangen door veilige SKG*** cilinders met anti-kerntrekbeveiliging."
  };

  const content = (
    <>
      <h2>Waarom uw sloten vervangen?</h2>
      <p>
        Goede sloten zijn de eerste en belangrijkste verdedigingslinie tegen inbrekers. Veel oudere woningen zijn nog uitgerust met verouderde cilinders die binnen enkele seconden te openen zijn met de zogenaamde 'kerntrekmethode' of 'Bulgaarse methode'. Door uw sloten preventief te vervangen door modern, <strong>SKG-gecertificeerd</strong> veiligheidsbeslag, verkleint u de kans op een inbraak aanzienlijk.
      </p>
      
      <h3>Anti-Kerntrek Cilinders en Veiligheidsbeslag (SKG***)</h3>
      <p>
        Sinds enkele jaren eist het Politiekeurmerk Veilig Wonen (PKVW) dat nieuwbouwwoningen en gerenoveerde deuren worden voorzien van anti-kerntrekbeveiliging. Wij adviseren en plaatsen uitsluitend SKG*** (3 sterren) cilinders en veiligheidsbeslag. Dit materiaal is bewezen inbraakwerend en is uitgerust met een stalen brug die het uittrekken van de cilinderkern vrijwel onmogelijk maakt.
      </p>

      <h3>Wanneer is het verstandig om sloten te vervangen?</h3>
      <ul>
        <li><strong>Nieuwe Woning:</strong> U weet nooit hoeveel reservesleutels de vorige bewoner nog in omloop heeft. Vervang altijd uw sloten na een verhuizing.</li>
        <li><strong>Sleutels Kwijt of Gestolen:</strong> Als u uw sleutelbos bent kwijtgeraakt, vooral als er adresgegevens bij zaten.</li>
        <li><strong>Verouderd Materiaal:</strong> Als uw huidige sloten geen SKG keurmerk of kerntrekbeveiliging hebben.</li>
        <li><strong>Defecten:</strong> Als de sleutel stroef draait of het slot hapert. Voorkom dat de sleutel afbreekt.</li>
      </ul>
      
      <h3>Onze Werkwijze</h3>
      <p>
        Bij een aanvraag voor nieuwe sloten adviseren wij u graag aan huis over de beste beveiligingsopties voor uw specifieke deuren en ramen. Van standaard oplegsloten, meerpuntsluitingen tot geavanceerde veiligheidscilinders. Wij monteren alles netjes af en geven u uiteraard alle bijbehorende sleutels en certificaten direct mee.
      </p>
    </>
  );

  return (
    <ServicePageTemplate
      title="Sloten Vervangen & Beveiliging"
      description="Beveilig uw woning met SKG*** gecertificeerde sloten en anti-kerntrekbeslag. Snel, vakkundig en voor een vaste prijs."
      schema={schema}
      content={content}
    />
  );
}
