import React from 'react';
import GoogleReviewCard, { GoogleReview } from './GoogleReviewCard/GoogleReviewCard';

const REVIEWS: GoogleReview[] = [
  {
    name: "Daan Boer",
    avatarLetter: "D",
    avatarColor: "#00897B",
    date: "1 dag geleden",
    rating: 5,
    text: "Uitstekende ervaring. Ik had mezelf buitengesloten en stond in de kou. Ze wisten precies wat er moest gebeuren. Ze hebben de deur binnen no-time geopend. 100% schadevrij en met vaste prijzen."
  },
  {
    name: "Sophie van den Berg",
    avatarLetter: "S",
    avatarColor: "#43A047",
    date: "5 dagen geleden",
    rating: 5,
    text: "Top service! De sleutel was afgebroken in het slot. De monteur had de juiste apparatuur bij zich. Het probleem was binnen no-time opgelost. Vriendelijke monteur en vlotte afhandeling."
  },
  {
    name: "Kevin Jansen",
    avatarLetter: "K",
    avatarColor: "#3F51B5",
    date: "3 weken geleden",
    rating: 5,
    text: "Fantastisch bedrijf. Sleutel aan de binnenkant laten zitten en de deur viel in het slot. Ondanks het late tijdstip waren ze snel aanwezig. De deur werd 100% schadevrij geopend."
  }
];

export default function ReviewsSection() {
  return (
    <section className="bg-gray-50 py-16 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-10">
          <p className="text-brand-red font-bold uppercase tracking-wider text-sm mb-2">KLANTBEOORDELINGEN</p>
          <h2 className="text-3xl font-extrabold text-brand-navy mb-4">Wat Onze Klanten Zeggen</h2>
          <div className="flex items-center gap-4">
            <span className="text-5xl font-extrabold text-brand-navy">4.9</span>
            <div className="flex flex-col">
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" width="20" height="20" fill="#fbbc04">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-gray-500 font-medium">247 Google beoordelingen</span>
              <span className="text-sm text-gray-700 font-semibold mt-0.5">Ervaringen van klanten</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <GoogleReviewCard key={idx} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
