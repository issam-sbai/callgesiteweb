"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    entreprise: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Logique de soumission du formulaire
    console.log("Formulaire soumis:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6 text-primary">Parlons de votre projet</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Prêt à faire passer votre service client au niveau supérieur ? Contactez-nous dès aujourd'hui pour un devis
            personnalisé.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Contactez-nous</h3>
              <p className="text-muted-foreground leading-relaxed">
                Notre équipe est là pour répondre à toutes vos questions et vous accompagner dans le développement de
                votre activité.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-start justify-between gap-8 mt-8">
              <div className="space-y-6 flex-1">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Téléphone</div>
                    <div className="text-muted-foreground">+212 5 22 23 19 95</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground">contact@callgae.com</div>
                    <div className="text-muted-foreground">recrutement@callgae.com</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <a
                    href="https://maps.app.goo.gl/PT3UyNCk63Dt6nEBA"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View our location on Google Maps"
                  >
                    <MapPin className="h-6 w-6 text-primary mt-1" />
                  </a>
                  <div>
                    <div className="font-semibold">Adresse</div>
                    <div className="text-muted-foreground">
                      Bd d'Anfa, 20250
                      <br />
                      Casablanca, Maroc
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Horaires</div>
                    <div className="text-muted-foreground">
                      Lun - Ven: 8h00 - 18h00
                      <br />
                      Sam: 9h00 - 13h00
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Embedded Map */}
              <div className="flex-1 w-full md:w-[50%] h-[350px] rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps?q=33.590635,-7.636642&hl=fr&z=16&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  title="Call GAE office location on Google Maps"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

          </div>


          <Card className="border-border bg-card">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium mb-2">
                      Nom complet *
                    </label>
                    <Input
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium mb-2">
                      Téléphone *
                    </label>
                    <Input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                      className="bg-background border-border"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="entreprise" className="block text-sm font-medium mb-2">
                    Entreprise
                  </label>
                  <Input
                    id="entreprise"
                    name="entreprise"
                    value={formData.entreprise}
                    onChange={handleChange}
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="bg-background border-border"
                    placeholder="Décrivez vos besoins en détail..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Envoyer le message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
