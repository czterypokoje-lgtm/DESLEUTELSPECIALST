import React from 'react';
import Link from 'next/link';

interface ServicePageProps {
  title: string;
  description: string;
  content: React.ReactNode;
  schema: any;
}

export default function ServicePageTemplate({ title, description, content, schema }: ServicePageProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      {/* Service Hero */}
      <section className="bg-brand-navy text-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            {description}
          </p>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-8">
          
          <article className="flex-grow md:w-2/3 prose prose-lg prose-blue max-w-none text-gray-700">
            {content}
          </article>

          <aside className="w-full md:w-1/3">
            <div className="bg-gray-50 border border-gray-100 p-6 rounded-xl shadow-sm sticky top-24">
              <h3 className="text-xl font-bold text-brand-navy mb-4">Direct Hulp Nodig?</h3>
              <p className="text-sm text-gray-600 mb-6">Wij zijn 24/7 bereikbaar en binnen 30 minuten ter plaatse in de regio.</p>
              
              <a href="tel:0850000000" className="flex justify-center items-center gap-2 bg-brand-red hover:bg-red-700 text-white w-full py-3 rounded-lg font-bold text-lg transition-colors mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Bel: 085 000 0000
              </a>
              
              <Link href="/contact" className="block text-center w-full bg-white border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white py-3 rounded-lg font-bold transition-colors">
                Contactformulier
              </Link>
              
              <ul className="mt-6 space-y-3 text-sm text-gray-600 font-medium">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Vaste prijs vooraf</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Geen voorrijkosten</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Pinnen mogelijk</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> SKG gecertificeerd</li>
              </ul>
            </div>
          </aside>

        </div>
      </section>
    </>
  );
}
