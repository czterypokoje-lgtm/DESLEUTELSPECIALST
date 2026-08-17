import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CITIES } from '@/config/cities';
import ServicePageTemplate from '@/components/ServicePageTemplate';

const SERVICES = [
  { slug: 'deur-openen', title: 'Deur Openen', keyword: 'deur openen' },
  { slug: 'sloten-vervangen', title: 'Sloten Vervangen', keyword: 'sloten vervangen' },
  { slug: 'inbraakschade', title: 'Inbraakschade Herstel', keyword: 'inbraakschade herstel' },
  { slug: 'smart-locks', title: 'Smart Locks Installatie', keyword: 'smart locks installeren' },
  { slug: 'autosleutels', title: 'Autosleutels Bijmaken', keyword: 'autosleutel bijmaken' },
  { slug: 'kluizen', title: 'Kluizen Openen', keyword: 'kluis openen' },
];

export async function generateStaticParams() {
  const params: { slug: string; citySlug: string }[] = [];
  for (const service of SERVICES) {
    for (const city of CITIES) {
      params.push({ slug: service.slug, citySlug: city.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; citySlug: string }> }): Promise<Metadata> {
  const { slug, citySlug } = await params;
  const city = CITIES.find(c => c.slug === citySlug);
  const service = SERVICES.find(s => s.slug === slug);
  
  if (!city || !service) return {};
  
  return {
    title: `${service.title} in ${city.city} | De Sleutelspecialist 24`,
    description: `${service.title} in ${city.city} nodig? Wij zijn binnen ${city.travelTime} ter plaatse in regio ${city.region}. Vaste prijs vooraf. Bel direct!`,
    alternates: {
      canonical: `https://desleutelspecialst24.nl/diensten/${slug}/${citySlug}`,
    }
  };
}

export default async function ServiceCityPage({ params }: { params: Promise<{ slug: string; citySlug: string }> }) {
  const { slug, citySlug } = await params;
  const city = CITIES.find(c => c.slug === citySlug);
  const service = SERVICES.find(s => s.slug === slug);
  
  if (!city || !service) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "provider": {
      "@type": "LocalBusiness",
      "name": `De Sleutelspecialist 24 - ${city.city}`
    },
    "areaServed": {
      "@type": "City",
      "name": city.city
    },
    "description": `${service.title} service in ${city.city}. Snel, vakkundig en voor een vaste prijs.`
  };

  const content = (
    <>
      <h2>Specialist voor {service.title} in {city.city}</h2>
      <p>
        Bent u op zoek naar een betrouwbare vakman voor <strong>{service.keyword} in {city.city}</strong> of omstreken? De Sleutelspecialist 24 staat dag en nacht voor u klaar. Vanuit onze basis bedienen wij de gehele regio {city.region} en zijn we in {city.city} gemiddeld binnen {city.travelTime} ter plaatse.
      </p>
      
      <h3>Waarom kiezen voor ons in {city.city}?</h3>
      <p>
        Als lokale specialist weten we hoe belangrijk snelle en eerlijke hulp is. Daarom werken wij uitsluitend met heldere tarieven zonder verborgen voorrijkosten. Onze monteurs in {city.city} zijn SKG en PKVW gecertificeerd, wat betekent dat u verzekerd bent van veilig en vakkundig werk.
      </p>

      <ul>
        <li><strong>Altijd Dichtbij:</strong> Binnen {city.travelTime} in {city.city}.</li>
        <li><strong>Vaste Prijzen:</strong> U weet vooraf exact wat {service.keyword} gaat kosten.</li>
        <li><strong>PIN Aanwezig:</strong> U kunt bij onze monteur direct veilig pinnen.</li>
        <li><strong>Garantie:</strong> Standaard garantie op alle geleverde materialen en montage.</li>
      </ul>
      
      <h3>Onze Werkwijze in regio {city.region}</h3>
      <p>
        Wanneer u ons belt vanuit {city.city}, krijgt u direct een monteur aan de lijn. Geen lang wachtmenu, maar direct contact met degene die u komt helpen. Wij bespreken het probleem, geven u een prijsopgave en sturen direct de dichtstbijzijnde servicewagen naar uw adres in {city.city}.
      </p>
      
      <p>
        Wacht niet langer en kies voor de betrouwbaarste oplossing voor {service.keyword} in {city.city}. Wij staan voor u klaar!
      </p>
    </>
  );

  return (
    <ServicePageTemplate
      title={`${service.title} in ${city.city}`}
      description={`${service.title} nodig in ${city.city}? Binnen ${city.travelTime} ter plaatse. Direct hulp zonder verborgen kosten.`}
      schema={schema}
      content={content}
    />
  );
}
