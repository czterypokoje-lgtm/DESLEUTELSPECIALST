import React from 'react';
import Link from 'next/link';

const services = [
  {
    title: "Deur Openen",
    desc: "Buitengesloten of sleutel kwijt? Wij openen uw deur schadevrij, snel en vakkundig.",
    href: "/diensten/deur-openen",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4Z"/><path d="M3 10v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10"/><path d="M12 15h.01"/></svg>
  },
  {
    title: "Sloten Vervangen",
    desc: "Oude sloten vervangen door veilig SKG*** veiligheidsbeslag met anti-kerntrek.",
    href: "/diensten/sloten-vervangen",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="1"/><path d="m12 12-2.5 2.5"/></svg>
  },
  {
    title: "Inbraakschade Herstel",
    desc: "Slachtoffer van inbraak? Wij repareren de schade en beveiligen uw woning direct.",
    href: "/diensten/inbraakschade",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
  },
  {
    title: "Smart Locks & Nuki",
    desc: "Uw deur openen met uw smartphone? Wij installeren en configureren slimme sloten.",
    href: "/diensten/smart-locks",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
  },
  {
    title: "Autosleutels & Contactslot",
    desc: "Contactslot kapot of autosleutel afgebroken? Wij repareren op locatie.",
    href: "/diensten/autosleutels",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
  },
  {
    title: "Kluizen Openen",
    desc: "Code vergeten of sleutel kwijt? Wij openen kluizen discreet en betrouwbaar.",
    href: "/diensten/kluizen",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 15v3"/><path d="M9 12H6"/><path d="M18 12h-3"/></svg>
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">Onze Slotenmaker Diensten</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Van spoedgevallen tot het beveiligen van uw woning, wij bieden een compleet dienstenpakket voor particulieren en bedrijven.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Link key={idx} href={service.href} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:border-brand-blue transition-all group flex flex-col items-start text-left">
              <div className="bg-blue-50 text-brand-blue p-4 rounded-lg mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{service.desc}</p>
              <span className="text-brand-red font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Lees meer 
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
