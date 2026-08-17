import React from 'react';

const faqs = [
  {
    question: 'Wat moet ik doen als ik ben buitengesloten?',
    answer: 'Als u uzelf heeft buitengesloten, probeer dan niet zelf het slot te forceren om verdere schade te voorkomen. Neem direct contact op met De Sleutelspecialist 24 via 085 000 0000. Onze monteurs zijn binnen 30 tot 60 minuten ter plaatse en openen uw deur 100% schadevrij met speciaal gereedschap.'
  },
  {
    question: 'Waar kan ik met spoed een slot laten vervangen?',
    answer: 'Onze volledig uitgeruste mobiele servicebussen patrouilleren dagelijks in de regio Utrecht, Amsterdam, Almere, Amersfoort en de gehele Randstad. Wij komen direct naar uw woning of bedrijf toe en vervangen uw sloten ter plaatse, direct uit voorraad met SKG gecertificeerde cilinders.'
  },
  {
    question: 'Wat is de beste service na een inbraak?',
    answer: 'Na een inbraak is het belangrijk om snel de beveiliging te herstellen. De Sleutelspecialist 24 biedt een spoedservice voor inbraakschade. Wij herstellen de schade, plaatsen tijdelijke noodvoorzieningen indien nodig, en monteren direct nieuwe inbraakwerende SKG*** sloten zodat u weer veilig kunt slapen.'
  },
  {
    question: 'Wat zijn de kosten voor het openen van een deur?',
    answer: 'De kosten voor het openen van een deur zijn afhankelijk van het type slot en het tijdstip. U ontvangt bij ons echter altijd vooraf telefonisch een vaste prijsopgave, zodat u niet voor verrassingen komt te staan. Geen verborgen kosten, wel duidelijke en transparante tarieven.'
  },
  {
    question: 'Welke slotenmaker werkt zonder onnodige schade aan te richten?',
    answer: 'De Sleutelspecialist 24 gebruikt geavanceerde technieken (zoals lockpicking en de flippermethode) om deuren en sloten schadevrij te openen. In meer dan 95% van de gevallen kunnen wij de deur openen zonder de cilinder te hoeven uitboren of het deurbeslag te beschadigen.'
  }
];

export default function FaqSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-brand-red font-bold uppercase tracking-wider text-sm mb-2">VEELGESTELDE VRAGEN</p>
          <h2 className="text-3xl font-extrabold text-brand-navy mb-4">Alles over Sloten &amp; Beveiliging</h2>
          <p className="text-gray-600">
            Heeft u vragen over kosten, aanrijtijden of schadevrij openen? Bekijk onze meest gestelde vragen.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-gray-50 border border-gray-200 rounded-lg"
            >
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-brand-navy hover:text-brand-red transition-colors">
                <span>{faq.question}</span>
                <span className="transition-transform group-open:rotate-180">
                  <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </span>
              </summary>
              <div className="text-gray-600 mt-2 p-4 pt-0">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
