import { Phone, Mail, MapPin, Facebook, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-8 w-8" />
              <span className="text-2xl font-bold">Call GAE</span>
            </div>
            <p className="text-gray-100 leading-relaxed">
              Votre partenaire de confiance pour tous vos besoins de centre d'appel à Casablanca. Excellence et
              professionnalisme garantis.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitez notre page Facebook"
                className="underline-offset-4 hover:underline hover:opacity-80 transition-all"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitez notre page LinkedIn"
                className="underline-offset-4 hover:underline hover:opacity-80 transition-all"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitez notre page Instagram"
                className="underline-offset-4 hover:underline hover:opacity-80 transition-all"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-3 text-gray-100">
              {["Émission d'appels", "Réception d'appels", "Support client", "Télémarketing"].map((service, i) => (
                <li key={i}>
                  <a
                    href="/services"
                    className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Entreprise</h3>
            <ul className="space-y-3 text-gray-100">
              <li>
                <a
                  href="/qui-sommes-nous"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  Qui sommes-nous
                </a>
              </li>
              <li>
                <a
                  href="/comment-ca-marche"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  Comment ça marche
                </a>
              </li>
              <li>
                <a
                  href="/qui-sommes-nous#team"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  Notre équipe
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  Nos Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-4 text-gray-100">
              <div className="flex items-center space-x-3">
                <a
                  href="https://maps.app.goo.gl/PT3UyNCk63Dt6nEBA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Voir notre emplacement sur Google Maps"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  <MapPin className="h-6 w-6 mt-1" />
                </a>
                <span>Maarif, Casablanca</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5" />
                <a
                  href="tel:+212522231995"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  +212 5 22 23 19 95
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5" />
                <a
                  href="mailto:contact@callgae.com"
                  className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
                >
                  contact@callgae.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-gray-200 text-sm">
          <p>
            &copy; 2025 Call GAE. Tous droits réservés. |{" "}
            <a
              href="/politique-de-confidentialite"
              className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
            >
              Politique de confidentialité
            </a>{" "}
            |{" "}
            <a
              href="/mentions-legales"
              className="underline underline-offset-4 hover:underline hover:opacity-90 transition-all"
            >
              Mentions légales
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
