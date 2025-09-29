import { Card, CardContent } from "@/components/ui/card"
import { PhoneCall, PhoneIncoming, Headphones, BarChart3, Shield, Clock } from "lucide-react"

const services = [
  {
    icon: PhoneCall,
    title: "Émission d'appels",
    description:
      "Campagnes d'appels sortants pour la prospection, le marketing téléphonique et la prise de rendez-vous.",
  },
  {
    icon: PhoneIncoming,
    title: "Réception d'appels",
    description: "Service client professionnel, support technique et gestion des demandes de vos clients.",
  },
  {
    icon: Headphones,
    title: "Support client",
    description: "Assistance clientèle multilingue avec des agents formés pour représenter votre marque.",
  },
  {
    icon: BarChart3,
    title: "Reporting détaillé",
    description: "Analyses complètes et rapports en temps réel pour optimiser vos campagnes.",
  },
  {
    icon: Shield,
    title: "Sécurité garantie",
    description: "Protection des données clients et conformité aux standards de sécurité les plus élevés.",
  },
  {
    icon: Clock,
    title: "Disponibilité 24/7",
    description: "Service continu pour répondre aux besoins de vos clients à tout moment.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">Nos services principaux</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Découvrez notre gamme complète de services de centre d'appel conçus pour faire croître votre entreprise et
            satisfaire vos clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
              <CardContent className="p-8">
                <div className="mb-6">
                  <service.icon className="h-12 w-12 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-card-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
