import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Kluizen Openen & Kluis Reparatie | De Sleutelspecialist 24",
  description: "Code van uw kluis vergeten of kluissleutel kwijt? Wij openen uw kluis discreet, veilig en schadevrij. Gecertificeerde kluizenspecialist.",
};

export default function KluizenPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Safe Opening Service",
    "provider": {
      "@type": "LocalBusiness",
      "name": "De Sleutelspecialist 24"
    },
    "description": "Schadevrij en discreet openen van kluizen en brandkasten."
  };

  const content = (
    <>
      <h2>Kluis Openen Zonder Schade</h2>
      <p>
        Heeft u belangrijke documenten, geld of sieraden veilig opgeborgen in een kluis, maar kunt u deze plotseling niet meer openen? Een vergeten code, een defect digitaal slot, lege batterijen of een verloren kluissleutel zorgen voor veel stress. Als gecertificeerde slotenmakers hebben wij de expertise in huis om kluizen en brandkasten discreet en veelal schadevrij te openen.
      </p>
      
      <h3>Hoe openen wij een kluis?</h3>
      <p>
        Elke kluis is uniek (van simpele privékluizen tot zware, inbraakwerende brandkasten van merken als Lips of Chubb). Onze aanpak verschilt dan ook per situatie:
      </p>
      <ul>
        <li><strong>Manipulatie:</strong> Bij veel mechanische cijfersloten of sleutelsloten kunnen wij met speciale technieken (zoals een endoscoop of lockpicking) de kluis schadevrij openen.</li>
        <li><strong>Noodstroom:</strong> Als een elektronische kluis niet opent door lege batterijen, kunnen wij vaak noodstroom toedienen om de kluis met uw eigen code te openen.</li>
        <li><strong>Boren:</strong> Als manipulatie niet mogelijk is, zullen we in overleg met u een uiterst kleine boring uitvoeren op een precies berekend punt (het 'boorschema' van de fabrikant). Na het openen kunnen wij het slot vaak vervangen en de boring onzichtbaar en veilig afdichten, zodat uw kluis zijn inbraakwerende certificering behoudt.</li>
      </ul>

      <h3>Discretie Gegarandeerd</h3>
      <p>
        We begrijpen dat de inhoud van uw kluis privé is. Wij werken met de hoogste mate van integriteit en discretie. Zodra de kluis is geopend, kunt u zelf in alle rust de inhoud veiligstellen.
      </p>
      <p>
        <strong>Let op:</strong> Bij het openen van een kluis zullen wij u altijd vragen om u te legitimeren, om er zeker van te zijn dat u de rechtmatige eigenaar bent.
      </p>
    </>
  );

  return (
    <ServicePageTemplate
      title="Kluizen & Brandkasten Openen"
      description="Kluissleutel kwijt of code vergeten? Wij openen kluizen discreet en vakkundig met behoud van de veiligheidswaarde."
      schema={schema}
      content={content}
    />
  );
}
