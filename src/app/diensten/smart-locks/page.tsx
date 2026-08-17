import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Smart Locks & Digitale Sloten Installatie | De Sleutelspecialist 24",
  description: "Maak uw deur slim! Wij installeren en configureren Smart Locks zoals Nuki en Yale. Veilig uw deur openen met uw smartphone.",
};

export default function SmartLocksPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Smart Lock Installation",
    "provider": {
      "@type": "LocalBusiness",
      "name": "De Sleutelspecialist 24"
    },
    "description": "Installatie, montage en configuratie van Smart Locks (digitale deursloten)."
  };

  const content = (
    <>
      <h2>Welkom in de toekomst: Smart Locks</h2>
      <p>
        Nooit meer zoeken naar uw sleutels en altijd de controle over wie er toegang heeft tot uw woning of bedrijfspand. Met een Smart Lock (een slim of digitaal deurslot) opent en sluit u uw deuren veilig en eenvoudig via uw smartphone. De Sleutelspecialist 24 is expert in de installatie en configuratie van toonaangevende Smart Lock systemen, waaronder Nuki, Yale en Bold.
      </p>
      
      <h3>De Voordelen van een Slim Slot</h3>
      <ul>
        <li><strong>Sleutelloos Gemak:</strong> Uw smartphone is uw sleutel. Met 'Auto Unlock' gaat de deur zelfs automatisch voor u open als u aan komt lopen.</li>
        <li><strong>Toegangsbeheer op Afstand:</strong> Geef tijdelijke toegang aan de schoonmaker, hondenuitlater of Airbnb-gasten, waar u ook bent ter wereld.</li>
        <li><strong>Veilig & Gecontroleerd:</strong> Zie precies in de app via een logboek wie er hoe laat de deur heeft geopend. Smart locks gebruiken zwaar versleutelde verbindingen (bank-grade encryptie).</li>
        <li><strong>Integratie:</strong> Vaak te koppelen met uw Smart Home systemen (Google Home, Apple HomeKit, Ring).</li>
      </ul>

      <h3>Installatie en Configuratie door een Expert</h3>
      <p>
        Hoewel sommige Smart Locks als "doe-het-zelf" worden verkocht, is een juiste installatie cruciaal voor de veiligheid en soepele werking. Past het slot op uw huidige cilinder? Heeft u een speciale veiligheidscilinder nodig die vanaf twee kanten bedienbaar is (hotelfunctie)? 
      </p>
      <p>
        Onze monteurs komen langs, beoordelen uw huidige deurbeslag, installeren het slimme slot, kalibreren het mechanisme en helpen u bij het veilig instellen van de app. 
      </p>

      <h3>Zakelijke Oplossingen (Elektronische Toegangscontrole)</h3>
      <p>
        Ook voor kleine en middelgrote bedrijven bieden wij geavanceerde oplossingen met tags, druppels, of pincode-panelen. Geen gedoe meer met zoekgeraakte bedrijfssleutels; u blokkeert eenvoudig de toegang via de beheersoftware. Vraag naar de mogelijkheden voor uw kantoorpand.
      </p>
    </>
  );

  return (
    <ServicePageTemplate
      title="Smart Locks & Toegangscontrole"
      description="Professionele installatie en configuratie van slimme deursloten (Smart Locks). Veilig, sleutelloos en altijd overzicht."
      schema={schema}
      content={content}
    />
  );
}
