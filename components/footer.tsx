import { Phone, Mail, MapPin, Facebook, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-8 w-8" />
              <span className="text-2xl font-bold">Call gae</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Votre partenaire de confiance pour tous vos besoins de centre d'appel à Casablanca. Excellence et
              professionnalisme garantis.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 hover:text-primary-foreground/80 cursor-pointer transition-colors" />
              <Linkedin className="h-6 w-6 hover:text-primary-foreground/80 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 hover:text-primary-foreground/80 cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>
                <a href="/services" className="hover:text-primary-foreground transition-colors">
                  Émission d'appels
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary-foreground transition-colors">
                  Réception d'appels
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary-foreground transition-colors">
                  Support client
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary-foreground transition-colors">
                  Télémarketing
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Entreprise</h3>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>
                <a href="/qui-sommes-nous" className="hover:text-primary-foreground transition-colors">
                  Qui sommes-nous
                </a>
              </li>
              <li>
                <a href="/comment-ca-marche" className="hover:text-primary-foreground transition-colors">
                  Comment ça marche
                </a>
              </li>
              <li>
                <a href="/qui-sommes-nous#team" className="hover:text-primary-foreground transition-colors">
                  Notre équipe
                </a>
              </li>

              <li>
                <a href="/services" className="hover:text-primary-foreground transition-colors">
                  Nos Services
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-4 text-primary-foreground/80">
              <div className="flex items-center space-x-3">
                <a
                  href="https://maps.app.goo.gl/PT3UyNCk63Dt6nEBA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View our location on Google Maps"
                >
                  <MapPin className="h-6 w-6  mt-1" />
                </a>
                <span>Maarif, Casablanca</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5" />
                <span>+212 5 22 23 19 95</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5" />
                <span>contact@callgae.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 Call GAE. Tous droits réservés. | Politique de confidentialité | Mentions légales</p>
        </div>
      </div>
    </footer>
  )
}
