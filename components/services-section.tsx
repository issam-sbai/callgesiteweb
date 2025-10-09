import { Card, CardContent } from "@/components/ui/card"
import { PhoneCall, PhoneIncoming, Headphones, BarChart3, Shield, Clock, Link as LinkIcon} from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: PhoneCall,
    title: "Émission d'appels",
    description:
      "Campagnes d’appels sortants pour la prospection téléphonique, la qualification de leads et la prise de rendez-vous B2B/B2C.",
  },
  {
    icon: PhoneIncoming,
    title: "Réception d'appels",
    description: "Service client professionnel pour la gestion des demandes, le support technique et le SAV externalisé.",
  },
  {
    icon: Headphones,
    title: "Support client",
    description: "Un support client en plusieurs langues via téléphone, email ou chat.",
  },
  {
    icon: BarChart3,
    title: "Reporting détaillé",
    description: "Suivi des performances avec des rapports personnalisés et des indicateurs clés (KPI).",
  },
  {
    icon: Shield,
    title: "Sécurité garantie",
    description: "Un service conforme aux normes internationales avec une protection renforcée des données clients.",
  },
  {
    icon: Clock,
    title: "Disponibilité 24/7",
    description: "Un service continu 24/7 pour répondre aux besoins de vos clients à tout moment.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6 text-primary">Nos services principaux</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Découvrez notre gamme complète de services de centre d'appel conçus pour faire croître votre entreprise et
            satisfaire vos clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (

            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
              <Link href="/services" className="block">
                <CardContent className="p-8 cursor-pointer">
                  <div className="mb-6">
                    <service.icon className="h-12 w-12 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-card-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
