import React from 'react';
import Image from 'next/image';
import Hero from '@/components/Hero';
import ServicesGrid from '@/components/ServicesGrid';
import TrustProfile from '@/components/TrustProfile';
import GallerySection from '@/components/GallerySection';
import ServiceMapSection from '@/components/ServiceMapSection';
import ReviewsSection from '@/components/ReviewsSection';
import FaqSection from '@/components/FaqSection';
import { CITIES } from '@/config/cities';

export default function Home() {
  const topCities = CITIES.filter(c => c.priority === 'P1').map(c => ({
    "@type": "City",
    "name": c.city
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Locksmith", "Organization"],
    "name": "De Sleutelspecialist 24",
    "alternateName": "Sleutelspecialist24",
    "image": [
      "https://desleutelspecialst24.nl/images/locksmith-profile.jpg",
      "https://desleutelspecialst24.nl/images/team/berkan-acarol-autosleutelspecialist-utrecht.webp"
    ],
    "@id": "https://desleutelspecialst24.nl",
    "url": "https://desleutelspecialst24.nl",
    "telephone": "+31850041533",
    "email": "info@desleutelspecialist24.nl",
    "priceRange": "€€",
    "description": "Erkende 24/7 slotenmaker in Nederland. Binnen 25 minuten ter plaatse, 100% schadevrij deuren openen en inbraakschade herstel. Vaste prijzen vooraf.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Hoofdstraat 1",
      "addressLocality": "Amsterdam",
      "postalCode": "1011 AA",
      "addressCountry": "NL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 52.3676,
      "longitude": 4.9041
    },
    "areaServed": topCities,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "247"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.facebook.com/desleutelspecialist24",
      "https://www.instagram.com/desleutelspecialist24"
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      
      {/* Intro Section */}
      <section className="bg-white py-16" id="over-ons">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            
            <div className="w-full md:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="/images/locksmith-profile.jpg" 
                  alt="Lokale Slotenmaker met Bedrijfswagen" 
                  fill 
                  style={{ objectFit: 'cover' }} 
                  priority
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white flex gap-4 items-center">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy m-0 leading-tight">Erkende Vakman</h4>
                    <p className="text-sm text-gray-600 m-0">Altijd 100% schadevrij openen</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 prose prose-lg prose-blue">
              <h2 className="text-3xl font-extrabold text-brand-navy leading-tight">Uw Betrouwbare Slotenmaker in de Regio</h2>
              <p className="text-gray-600">
                Welkom bij <strong>De Sleutelspecialist 24</strong>. Heeft u zichzelf buitengesloten? Is de sleutel afgebroken in het slot of heeft u onverhoopt inbraakschade opgelopen? Onze gecertificeerde slotenmakers staan 24 uur per dag, 7 dagen per week voor u klaar met compleet ingerichte servicewagens.
              </p>
              
              <ul className="list-none pl-0 space-y-4 my-8">
                <li className="flex items-start gap-3">
                  <span className="mt-1 bg-green-100 text-green-600 p-1 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span>
                  <span><strong>SKG & PKVW Gecertificeerd:</strong> Wij werken uitsluitend met de hoogste kwaliteit veiligheidssloten.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 bg-green-100 text-green-600 p-1 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span>
                  <span><strong>Transparante Vaste Prijzen:</strong> U weet bij ons altijd vooraf telefonisch wat de exacte kosten zijn. Geen verrassingen achteraf.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 bg-green-100 text-green-600 p-1 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg></span>
                  <span><strong>Direct Lokaal Contact:</strong> Bij ons krijgt u geen landelijk callcenter aan de lijn, maar spreekt u direct de monteur uit uw eigen regio.</span>
                </li>
              </ul>
              
              <a href="tel:0850000000" className="inline-flex items-center gap-2 bg-[#ff6b00] hover:bg-[#e66000] text-white px-6 py-3 rounded-xl font-bold transition-colors">
                Bel Nu: +31 850 041 533
              </a>
            </div>

          </div>
        </div>
      </section>

      <TrustProfile />
      <ServicesGrid />
      <GallerySection />
      <ServiceMapSection />
      <ReviewsSection />
      <FaqSection />

    </main>
  );
}
