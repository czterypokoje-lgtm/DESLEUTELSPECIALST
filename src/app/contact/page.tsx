import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Offerte Aanvragen | De Sleutelspecialist 24',
  description: 'Neem contact op met De Sleutelspecialist 24 voor een vrijblijvende offerte of directe noodhulp. 24/7 bereikbaar via 085 000 0000.',
};

export default function ContactPage() {
  return (
    <main>
      <div className="bg-[#0a1526] text-white py-16 border-b-[6px] border-brand-red">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact & Offerte Aanvragen</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
            Heeft u met spoed een slotenmaker nodig, of wilt u een vrijblijvende prijsopgave voor het vervangen van sloten? Neem direct contact op.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-extrabold text-brand-navy mb-6">Direct Hulp Nodig?</h2>
            <p className="text-gray-600 mb-8">
              Bij spoed, zoals buitensluiting of inbraakschade, kunt u het beste telefonisch contact met ons opnemen. We zijn 24 uur per dag, 7 dagen per week bereikbaar en kunnen binnen 30 minuten ter plaatse zijn.
            </p>
            
            <div className="space-y-6">
              <a href="tel:0850000000" className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-brand-red hover:shadow-md transition-all group">
                <div className="bg-[#ff6b00] text-white p-3 rounded-full group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-brand-navy">Bel ons (24/7 Spoed)</h3>
                  <p className="text-brand-red font-semibold text-xl">085 000 0000</p>
                </div>
              </a>

              <a href="mailto:info@desleutelspecialist24.nl" className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-brand-red hover:shadow-md transition-all group">
                <div className="bg-brand-navy text-white p-3 rounded-full group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-brand-navy">E-mail</h3>
                  <p className="text-gray-600">info@desleutelspecialist24.nl</p>
                </div>
              </a>
            </div>

            <div className="mt-12 bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-brand-navy mb-4">Bedrijfsgegevens</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><strong>De Sleutelspecialist 24</strong></li>
                <li>Hoofdstraat 1</li>
                <li>1011 AA Amsterdam</li>
                <li>Nederland</li>
                <li className="pt-2"><strong>KVK:</strong> 12345678</li>
              </ul>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-extrabold text-brand-navy mb-6">Offerte Aanvragen</h2>
            <form className="space-y-5" action="#">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Naam</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none transition-all" placeholder="Uw naam" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Telefoonnummer</label>
                  <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none transition-all" placeholder="06 12345678" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">E-mailadres</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none transition-all" placeholder="naam@email.nl" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Postcode & Huisnummer</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none transition-all" placeholder="1234 AB, 12" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Uw bericht / omschrijving werkzaamheden</label>
                <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none transition-all" placeholder="Beschrijf uw probleem of wens..." required></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-navy hover:bg-[#ff6b00] text-white font-bold py-4 rounded-xl transition-colors shadow-md">
                Verstuur Aanvraag
              </button>
              <p className="text-xs text-gray-400 text-center mt-4">
                Wij nemen tijdens kantooruren binnen 1 uur contact met u op.
              </p>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}
