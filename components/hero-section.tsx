import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Users, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section id="accueil" className="pt-26 pb-16 bg-gradient-to-br from-background via-muted/30 to-accent/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
                {/* GAE Call est votre partenaire de confiance pour tous vos{" "}
                <span className="text-primary">besoins d'appels</span> */}
                Call GAE, votre partenaire de <span className="text-primary">confiance</span> en centre d’appel et  {" "}
                <span className="text-primary">service client externalisé.</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                Basé au Maroc, nous accompagnons les entreprises locales et
                internationales en externalisant leur service client, en menant des
                campagnes de téléprospection efficaces et en assurant un support disponible en plusieurs langues.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Commencer maintenant
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a href="/comment-ca-marche">
                <Button size="lg" variant="outline">
                  En savoir plus
                </Button>
              </a>

            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <Phone className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Disponibilité</div>
              </div>
              <div className="text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">5 ans</div>
                <div className="text-sm text-muted-foreground">D'expérience</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/30 rounded-2xl overflow-hidden">
              <img
                src="/professional-call-center-team-working-in-modern-of.jpg"
                alt="Équipe professionnelle GAE Call"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-6 shadow-lg">
              <div className="text-sm text-muted-foreground">Taux de satisfaction</div>
              <div className="text-3xl font-bold text-primary">98%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
