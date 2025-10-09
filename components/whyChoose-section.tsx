"use client"

import { Check } from "lucide-react"

const reasons = [
  "Disponibilité 24/7 : vos clients toujours pris en charge",
  "Équipe qualifiée et en plusieurs langues : français, anglais, arabe",
  "Solutions flexibles et sur mesure : adaptées à votre activité",
  "Taux de satisfaction client : 98 %",
  "Basé à Casablanca : une localisation stratégique proche de l’Europe et de l’Afrique",
  "Tarifs compétitifs : service premium au meilleur prix",
]

export function WhyChooseSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            Pourquoi choisir Call GAE ?
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            Choisir Call GAE, c’est opter pour un partenaire fiable et compétitif qui combine expertise, flexibilité et proximité.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 ">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex gap-4 items-start p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <Check className="w-7 h-7 text-green-500 mt-1 flex-shrink-0" />
              <p className="text-gray-700 text-base md:text-lg">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
