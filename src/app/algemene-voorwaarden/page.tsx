import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Algemene Voorwaarden | De Sleutelspecialist 24',
  description: 'De algemene voorwaarden van De Sleutelspecialist 24.',
};

export default function VoorwaardenPage() {
  return (
    <main>
      <div className="bg-[#0a1526] text-white py-16 border-b-[6px] border-brand-red">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Algemene Voorwaarden</h1>
          <p className="text-lg text-gray-300">
            Geldig vanaf 1 Januari 2026
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-blue">
          <h2>1. Algemeen</h2>
          <p>
            Deze algemene voorwaarden zijn van toepassing op alle aanbiedingen, offertes en overeenkomsten tussen De Sleutelspecialist 24 (hierna: "Opdrachtnemer") en de klant (hierna: "Opdrachtgever").
          </p>

          <h2>2. Offertes en Aanbiedingen</h2>
          <p>
            Alle offertes, zowel telefonisch als schriftelijk, zijn vrijblijvend en gebaseerd op de informatie die door de Opdrachtgever is verstrekt. Bij onjuiste informatie behoudt de Opdrachtnemer het recht om de uiteindelijke prijs aan te passen.
          </p>

          <h2>3. Uitvoering van de Overeenkomst</h2>
          <p>
            De Sleutelspecialist 24 zal de overeenkomst naar beste inzicht en vermogen en overeenkomstig de eisen van goed vakmanschap uitvoeren. Indien en voor zover een goede uitvoering van de overeenkomst dit vereist, heeft de Opdrachtnemer het recht bepaalde werkzaamheden te laten verrichten door derden.
          </p>

          <h2>4. Tarieven en Betaling</h2>
          <p>
            Voor onze spoeddiensten (zoals het openen van deuren buiten kantooruren) kunnen avond-, nacht- of weekendtoeslagen gelden. Deze toeslagen worden altijd vooraf duidelijk gecommuniceerd. Betaling dient direct na afloop van de werkzaamheden te geschieden, middels pin of contant, tenzij vooraf anders is overeengekomen.
          </p>

          <h2>5. Aansprakelijkheid en Schade</h2>
          <p>
            Wij streven ernaar deuren en sloten in 95% van de gevallen 100% schadevrij te openen. In uitzonderlijke gevallen, zoals bij het uitboren van een defect slot, kan schade onvermijdelijk zijn. Dit wordt altijd vooraf met de Opdrachtgever besproken. Opdrachtnemer is niet aansprakelijk voor indirecte schade, daaronder begrepen gevolgschade en gederfde winst.
          </p>

          <h2>6. Garantie</h2>
          <p>
            Op geleverde materialen, zoals nieuwe sloten en cilinders, geven wij de reguliere fabrieksgarantie, alsmede 12 maanden garantie op de montage.
          </p>
          
          <h2>7. Geschillen</h2>
          <p>
            Op alle rechtsbetrekkingen waarbij De Sleutelspecialist 24 partij is, is uitsluitend het Nederlands recht van toepassing.
          </p>
        </div>
      </section>
    </main>
  );
}
