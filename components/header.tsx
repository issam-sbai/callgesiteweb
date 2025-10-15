"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Link, Menu, X } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isJobModalOpen, setIsJobModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    telephone: "",
    email: "",
    entreprise: "",
    poste: "",
    message: "",
    cv: null as File | null
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData({
      ...formData,
      cv: file
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // You can add your form submission logic here
    setIsJobModalOpen(false)
    setFormData({
      nom: "",
      telephone: "",
      email: "",
      entreprise: "",
      poste: "",
      message: "",
      cv: null
    })
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <a href="/">
              <Image src="/image1.svg" alt="Call GAE Center" width={120} height={40} className="h-17 w-auto" />

              </a>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="/#accueil" className="text-foreground hover:text-primary transition-colors">
                Accueil
              </a>
              <a href="/services" className="text-foreground hover:text-primary transition-colors">
                Nos Services
              </a>
              <a href="/qui-sommes-nous" className="text-foreground hover:text-primary transition-colors">
                Qui sommes-nous
              </a>
              <a href="/comment-ca-marche" className="text-foreground hover:text-primary transition-colors">
                Comment ça marche
              </a>

              <Button variant="outline"
                onClick={() => setIsJobModalOpen(true)}
                className="border border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Postuler
              </Button>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary">
                <a href="/#contact" className="text-primary-foreground">Devis gratuit</a>
              </Button>
            </nav>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4">
              <div className="flex flex-col space-y-4">
                <a href="#accueil" className="text-foreground hover:text-primary transition-colors">
                  Accueil
                </a>
                <a href="/qui-sommes-nous" className="text-foreground hover:text-primary transition-colors">
                  Qui sommes-nous
                </a>
                <a href="/comment-ca-marche" className="text-foreground hover:text-primary transition-colors">
                  Comment ça marche
                </a>
                <a href="#services" className="text-foreground hover:text-primary transition-colors">
                  Services
                </a>
                <button
                  onClick={() => {
                    setIsJobModalOpen(true)
                    setIsMenuOpen(false)
                  }}
                  className="text-foreground hover:text-primary transition-colors text-left"
                >
                  Offres d'emploi
                </button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full">Devis gratuit</Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Job Offers Modal */}
      {isJobModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl">
            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="relative flex items-center justify-center mb-6">
                  <h2 className="text-2xl font-bold text-center text-primary w-full">
                    Postuler à une offre d'emploi
                  </h2>
                  <button
                    onClick={() => setIsJobModalOpen(false)}
                    className="absolute right-0 text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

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

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="entreprise" className="block text-sm font-medium mb-2">
                        Entreprise actuelle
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
                      <label htmlFor="poste" className="block text-sm font-medium mb-2">
                        Poste souhaité *
                      </label>
                      <select
                        id="poste"
                        name="poste"
                        value={formData.poste}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-border rounded-md bg-background text-sm"
                      >
                        <option value="">Sélectionnez un poste</option>
                        <option value="teleconseiller">Téléconseiller</option>
                        <option value="superviseur">Superviseur</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  {/* CV File Input */}
                  <div>
                    <label htmlFor="cv" className="block text-sm font-medium mb-2">
                      CV (PDF)
                    </label>
                    <Input
                      id="cv"
                      name="cv"
                      type="file"
                      onChange={handleFileChange}
                      required
                      className="bg-background border-border"
                      accept=".pdf,.doc,.docx"
                    />
                    {formData.cv && (
                      <p className="text-sm  text-muted-foreground mt-2">
                        Fichier sélectionné: {formData.cv.name}
                      </p>
                    )}
                  </div>

 <div>
  <label htmlFor="message" className="block text-sm font-medium mb-2">
    Lettre de motivation *
  </label>
  <Textarea
    id="message"
    name="message"
    rows={4}
    value={formData.message}
    onChange={handleChange}
    required
    className="bg-background border-border max-h-[9rem] overflow-y-auto"
    placeholder="Décrivez votre motivation et expérience..."
  />
</div>


                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsJobModalOpen(false)}
                      className="flex-1"
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      size="lg"
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Postuler maintenant
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </>
  )
}