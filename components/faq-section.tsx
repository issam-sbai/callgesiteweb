"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react"

// Define the FAQ type
interface FAQ {
  question: string
  answer: string
}

// FAQ data
const faqs: FAQ[] = [
  {
    question: "Combien de temps faut-il pour lancer un projet avec Call GAE ?",
    answer:
      "Le délai moyen est de 5 à 10 jours selon la complexité du projet. Cela inclut l’analyse de vos besoins, la mise en place des outils et la formation de l’équipe dédiée.",
  },
  {
    question: "Est-ce possible de commencer avec une petite équipe ?",
    answer:
      "Oui. Nous proposons des solutions flexibles et évolutives. Vous pouvez démarrer avec un nombre limité d’agents et augmenter progressivement selon vos besoins et vos volumes d’appels.",
  },
  {
    question: "Quelles étapes garantissent la qualité du service ?",
    answer: `Chaque projet inclut :
• La sélection et la formation d’agents spécialisés
• Un suivi par un chef de projet dédié
• Un reporting régulier avec des KPI précis (satisfaction client, taux de décroché, etc.)`,
  },
  {
    question: "Comment se passe le suivi après le lancement ?",
    answer:
      "Nous assurons un reporting continu et des réunions de suivi pour ajuster la stratégie en temps réel. Cela garantit une optimisation constante de vos campagnes et de votre retour sur investissement.",
  },
  {
    question: "Peut-on externaliser uniquement une partie du service client ?",
    answer:
      "Absolument. Vous pouvez externaliser tout ou partie de vos services : téléprospection, hotline, SAV, support technique ou multilingue. Nous adaptons la solution à vos objectifs.",
  },
  {
    question: "Call GAE est-il adapté aux entreprises européennes ?",
    answer:
      "Oui. Grâce à notre localisation à Casablanca et nos conseillers francophones et anglophones, nous servons aussi bien le marché marocain qu’international.",
  },
]

// FAQ Item component
function FAQItem({ faq }: { faq: FAQ }) {
  const [open, setOpen] = useState(false)

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-border bg-card cursor-pointer">
      <CardContent className="p-6">
        <button
          onClick={() => setOpen(!open)}
          className="flex justify-between items-center w-full text-left"
        >
          <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6 text-primary" />
            <h3 className="text-lg font-semibold text-card-foreground">{faq.question}</h3>
          </div>
          {open ? (
            <ChevronUp className="h-5 w-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          )}
        </button>

        {open && (
          <div className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-line">
            {faq.answer}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// FAQ Section component
export function FAQSection() {
  return (
    <section id="faq" className="py-15 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">FAQ</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cliquez sur une question pour afficher la réponse.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  )
}
