import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <>
      <section className="relative w-full bg-[#0a1526] pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden border-b-[6px] border-brand-red">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/locksmith-profile.jpg" 
            alt="Slotenmaker Team" 
            fill 
            className="object-cover object-right md:object-center opacity-30 mix-blend-luminosity" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1526] via-[#0a1526]/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full flex items-center">
          <div className="w-full max-w-2xl">
            <h2 className="text-xl md:text-2xl font-bold text-gray-400 mb-2">
              24/7 slotenmaker
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-2 leading-none tracking-tight">
              De Sleutelspecialist 24
            </h1>
            <h2 className="text-5xl md:text-7xl font-extrabold text-[#5c8ab5] mb-6 leading-none tracking-tight">
              Slotenmaker
            </h2>
            
            <p className="text-lg md:text-xl text-white font-medium mb-10">
              De Sleutelspecialist 24 is jouw vertrouwde slotenmaker in heel Nederland!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href="tel:0850000000" 
                className="flex-1 sm:flex-none flex justify-center items-center gap-2 bg-[#ff6b00] hover:bg-[#e66000] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                +31 850 041 533
              </a>
              <Link 
                href="/contact" 
                className="flex-1 sm:flex-none flex justify-center items-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0a1526] px-8 py-4 rounded-full font-bold text-lg transition-colors"
              >
                Neem contact op
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust USPs directly under Hero */}
      <div className="bg-white py-10 shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
          <div className="pt-4 md:pt-0 flex flex-col items-center">
            <svg className="mb-4 text-[#112240]" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m13 17 5-5-5-5M6 17l5-5-5-5"/></svg>
            <h3 className="text-xl font-bold text-[#ff6b00] mb-2">Snel aanwezig</h3>
            <p className="text-sm text-gray-600 max-w-xs mx-auto">
              Wij zijn al binnen 25 minuten bij u aan de deur aanwezig! Wel zo fijn!
            </p>
          </div>
          <div className="pt-4 md:pt-0 flex flex-col items-center">
            <svg className="mb-4 text-[#112240]" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            <h3 className="text-xl font-bold text-[#ff6b00] mb-2">Veilig & vertrouwd</h3>
            <p className="text-sm text-gray-600 max-w-xs mx-auto">
              Onze professionals werken zeer veilig en maken uw deur schadeloos open!
            </p>
          </div>
          <div className="pt-4 md:pt-0 flex flex-col items-center">
            <svg className="mb-4 text-[#112240]" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <h3 className="text-xl font-bold text-[#ff6b00] mb-2">24/7 bereikbaar</h3>
            <p className="text-sm text-gray-600 max-w-xs mx-auto">
              Wij zijn 24/7 bereikbaar om u te helpen bij uw slotproblemen, contacteer ons nu!
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
