import React from 'react';
import Image from 'next/image';

const GALLERY_IMAGES = [
  '/images/gallery/autosleutel-bijmaken-amsterdam.webp',
  '/images/gallery/sleutel-reparatie-inleren-bus.webp',
  '/images/gallery/autodeur-schadevrij-openen.webp'
];

export default function GallerySection() {
  return (
    <section className="bg-gray-50 py-16 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-brand-red font-bold uppercase tracking-wider text-sm mb-2">GALERIJ</p>
        <h2 className="text-3xl font-extrabold text-brand-navy mb-6">Ons Werk in Beelden</h2>
        <p className="text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed text-sm md:text-base">
          Bekijk hieronder een selectie van onze afgeronde praktijkprojecten en tevreden klanten in heel Nederland. Als erkend slotenmaker specialist zijn wij dagelijks actief met onze volledig uitgeruste mobiele servicebus. Of het nu gaat om het schadevrij openen van een deur, het vervangen van sloten, of spoedreparaties na inbraakschade: wij garanderen professioneel werk met originele materialen. Dankzij onze transparante tarieven, snelle responstijden en jarenlange expertise bespaart u onnodige wachtrijen.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {GALLERY_IMAGES.map((src, idx) => (
            <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-gray-200 group">
              <Image 
                src={src}
                alt={`Slotenmaker werk ${idx + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
