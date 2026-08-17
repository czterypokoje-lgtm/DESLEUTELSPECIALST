import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import Image from 'next/image';
import { CITIES } from '@/config/cities';

export async function generateStaticParams() {
  return CITIES.map(c => ({ citySlug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ citySlug: string }> }): Promise<Metadata> {
  const { citySlug } = await params;
  const city = CITIES.find(c => c.slug === citySlug);
  if (!city) return {};
  const pageUrl = `https://desleutelspecialst24.nl/werkgebied/${citySlug}`;
  return {
    title: {
      absolute: `Slotenmaker ${city.city} | Binnen 30 Min Aanwezig | 24/7`,
    },
    description: `Slotenmaker in ${city.city} nodig? Wij openen deuren schadevrij en vervangen sloten. Binnen ${city.travelTime} ter plaatse. Vaste prijs, PIN mogelijk. Bel direct!`,
    keywords: [city.keyword, `slotenmaker ${city.city.toLowerCase()}`, `deur openen ${city.city.toLowerCase()}`, `sloten vervangen ${city.city.toLowerCase()}`],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      url: pageUrl,
      title: `Slotenmaker ${city.city} | 24/7 Service`,
      description: `Buitengesloten in ${city.city}? Wij zijn er binnen ${city.travelTime}. Schadevrij openen en sloten vervangen.`,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `Slotenmaker ${city.city} — De Sleutelspecialist 24` }],
    },
  };
}

export default async function CityPage({ params }: { params: Promise<{ citySlug: string }> }) {
  const { citySlug } = await params;
  const city = CITIES.find(c => c.slug === citySlug);
  if (!city) notFound();

  const schema = {
    '@context': 'https://schema.org', '@type': 'Locksmith',
    '@id': `https://desleutelspecialst24.nl/werkgebied/${citySlug}#locksmith`,
    name: `De Sleutelspecialist 24 — ${city.city}`,
    url: `https://desleutelspecialst24.nl/werkgebied/${citySlug}`,
    telephone: '0850000000',
    address: { '@type': 'PostalAddress', addressLocality: city.city, addressRegion: city.region, addressCountry: 'NL' },
    geo: { '@type': 'GeoCoordinates', latitude: city.geo.lat, longitude: city.geo.lng },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' }],
  };

  return (
    <>
      <Script id={`city-schema-${citySlug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="bg-gray-50 pb-16">
        {/* City Hero */}
        <section className="bg-brand-navy text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Slotenmaker {city.city}</h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Buitengesloten of sloten vervangen? Wij zijn in gemiddeld <strong>{city.travelTime}</strong> ter plaatse in {city.city} en regio {city.region}.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="tel:0850000000" className="bg-brand-red text-white hover:bg-red-700 px-8 py-4 rounded-lg font-bold text-xl flex items-center justify-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
                Bel: 085 000 0000
              </a>
            </div>
            
            {/* Trust Badges */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm font-semibold opacity-90">
              <div className="flex items-center gap-2"><span className="text-green-400">✓</span> 24/7 Service</div>
              <div className="flex items-center gap-2"><span className="text-green-400">✓</span> Vaste prijs vooraf</div>
              <div className="flex items-center gap-2"><span className="text-green-400">✓</span> PIN mogelijk</div>
              <div className="flex items-center gap-2"><span className="text-green-400">✓</span> SKG & PKVW Erkend</div>
            </div>
          </div>
        </section>

        {/* Local Expert Section with Photo and Map */}
        <section className="max-w-6xl mx-auto px-4 -mt-8">
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2 prose prose-lg prose-blue max-w-none">
              <h2 className="text-2xl font-bold text-brand-navy">Uw Lokale Slotenmaker in {city.city}</h2>
              <p>
                Wanneer u in {city.city} voor een dichte deur staat of onverwacht uw sloten moet laten vervangen, wilt u een betrouwbare vakman die snel ter plaatse is zonder verborgen kosten.
              </p>
              <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 my-6 flex gap-4 items-start">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden relative">
                  <Image src="/images/locksmith-profile.jpg" alt={`Lokale slotenmaker ${city.city}`} fill style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 m-0">Gecertificeerde Monteur</h4>
                  <p className="text-sm text-gray-600 mt-1 mb-0">Onze specialisten voor regio {city.city} rijden rond met een volledig uitgeruste bedrijfswagen om u direct van dienst te kunnen zijn.</p>
                </div>
              </div>
              <p>
                Wij openen 95% van de deuren in {city.city} 100% schadevrij. Als we onverhoopt toch moeten boren, overleggen we dit altijd eerst en bieden we direct nieuwe SKG*** cilinders aan.
              </p>
            </div>
            
            <div className="md:w-1/2">
              <h3 className="text-xl font-bold text-brand-navy mb-4">Ons Werkgebied</h3>
              <div className="w-full h-[300px] bg-gray-200 rounded-xl overflow-hidden border-2 border-gray-100">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY_PLACEHOLDER&q=${encodeURIComponent(city.city + ', Netherlands')}&zoom=11`}
                ></iframe>
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">Locatie: {city.city}</p>
            </div>
          </div>
        </section>

        {/* Services in this city */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center text-brand-navy mb-10">Onze Diensten in {city.city}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['deur-openen', 'sloten-vervangen', 'inbraakschade', 'smart-locks', 'autosleutels', 'kluizen'].map((serviceSlug) => (
              <Link href={`/diensten/${serviceSlug}/${citySlug}`} key={serviceSlug} className="block group">
                <div className="bg-white p-6 rounded-xl border-2 border-transparent hover:border-brand-red transition-all shadow-sm hover:shadow-md h-full">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-red mb-2 capitalize">{serviceSlug.replace(/-/g, ' ')} in {city.city}</h3>
                  <p className="text-gray-600">Klik hier voor meer informatie over {serviceSlug.replace(/-/g, ' ')} in regio {city.city}.</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>
    </>
  );
}
