import { Button } from "@/components/ui/button"
import { MapPin, Award, Users, TrendingUp } from "lucide-react"

export function AboutSection() {
  return (
    <section id="apropos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold text-balance text-primary">
                Une approche globale pour un service d'excellence
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                GAE Call se positionne comme un acteur majeur dans le domaine des centres d'appel au Maroc. Nous
                proposons des solutions durables et efficaces pour tous vos besoins de communication.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Notre équipe d'experts accompagne les entreprises dans leur développement commercial grâce à des
                services personnalisés et une technologie de pointe.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Localisation</span>
                </div>
                <p className="text-muted-foreground">Maarif, Casablanca</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Certification</span>
                </div>
                <p className="text-muted-foreground">ISO 9001:2015</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Équipe</span>
                </div>
                <p className="text-muted-foreground">50+ agents qualifiés</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Croissance</span>
                </div>
                <p className="text-muted-foreground">+40% par an</p>
              </div>
            </div>

            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Découvrir notre équipe
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="/modern-call-center-office-interior-in-casablanca.jpg"
                alt="Bureau moderne GAE Call"
                className="w-full h-64 object-cover rounded-lg"
              />
              <img
                src="/professional-team-meeting-in-call-center.jpg"
                alt="Réunion d'équipe professionnelle"
                className="w-full h-40 object-cover rounded-lg"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="/call-center-agent-working-with-headset.jpg"
                alt="Agent avec casque"
                className="w-full h-40 object-cover rounded-lg"
              />
              <img
                src="/modern-technology-equipment-in-call-center.jpg"
                alt="Équipement technologique moderne"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
