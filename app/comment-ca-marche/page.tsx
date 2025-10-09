// app/infogae/page.tsx
import { FAQSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ServicesSection } from "@/components/services-section";
import TeamSection from "@/components/teamSection";
import { Button } from "@/components/ui/button";
import { Target, Users, ShieldCheck, CheckCircle2, Star, Check, Timer, Phone, Apple, User } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card"
import { PhoneCall, PhoneIncoming, Headphones, BarChart3, Shield, Clock } from "lucide-react"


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
export default function InfogaePage() {
    return (
        <>
            <div className="px-4 md:px-20 py-16 bg-muted/30">
                <div>
                    <Header />
                    {/* <div className="mx-auto mt-8 text-center bg-primary text-primary-foreground rounded-2xl p-10 shadow-lg ">
                        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-pretty sm:text-5xl lg:text-balance">Services</h1>
                    </div> */}
                </div>

                <section id="apropos" className="py-20 ">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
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

                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <h2 className="text-3xl md:text-4xl font-bold text-balance  text-primary">
                                        Comment ça marche avec Call GAE ?
                                    </h2>
                                    <p className="text-lg text-muted-foreground leading-relaxed">
                                        Chez Call GAE, nous simplifions l’externalisation de votre service client et de vos campagnes téléphoniques.
                                        Notre méthode repose sur un processus clair, rapide et efficace pour vous garantir des résultats mesurables dès les premières semaines.
                                    </p>
                                    <p className="text-xl text-muted-foreground text-primary max-w-3xl mx-auto">
                                        <b>
                                            Pourquoi notre méthode fonctionne ?
                                        </b>
                                    </p>
                                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                                        <li>Une mise en place rapide (quelques jours suffisent pour lancer un projet)</li>
                                        <li>Des KPI clairs pour mesurer la performance</li>
                                        <li>Une équipe qualifiée et multilingue à votre disposition</li>
                                        <li>Une flexibilité totale pour ajuster vos besoins en cours de route</li>
                                    </ul>
                                </div>

                                <Link href="/#contact" className="items-center" passHref>
                                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                        Contactez Call GAE dès aujourd’hui
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-16 px-6 lg:px-20 ">
                    {/* Section Title */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary">
                            Notre Processus en 5 Étapes
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Découvrez comment nous transformons vos besoins en solutions concrètes et performantes.
                        </p>
                    </div>

                    {/* Étapes Grid */}
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Étape 1 */}
                        <div className="bg-white rounded-2xl shadow-md p-8 transition-all duration-300 group hover:bg-primary">
                            <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-white">
                                <span className="text-primary group-hover:text-white">Étape 1</span> – Analyse gratuite de vos besoins
                            </h3>
                            <p className="text-muted-foreground leading-relaxed group-hover:text-white">
                                Nous commençons par un échange pour comprendre vos objectifs : volume d’appels,
                                langues nécessaires, horaires, et type de service (prospection, support, SAV).
                            </p>
                            <p className="text-muted-foreground leading-relaxed group-hover:text-white">
                                Cette étape nous permet de définir une stratégie adaptée à votre entreprise.
                            </p>
                        </div>

                        {/* Étape 2 */}
                        <div className="bg-white rounded-2xl shadow-md p-8 transition-all duration-300 group hover:bg-primary">
                            <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-white">
                                <span className="text-primary group-hover:text-white">Étape 2</span> – Proposition sur mesure
                            </h3>
                            <p className="text-muted-foreground leading-relaxed group-hover:text-white">
                                Nous élaborons une offre personnalisée qui inclut :
                            </p>
                            <ul className="list-disc list-inside leading-relaxed mb-2 group-hover:text-white">
                                <li>Le dimensionnement de l’équipe</li>
                                <li>Les outils technologiques adaptés</li>
                                <li>Les indicateurs de performance (KPI) à suivre</li>
                            </ul>
                            <p className="text-muted-foreground leading-relaxed group-hover:text-white mb-2">
                                Vous recevez une proposition claire et alignée avec vos objectifs et votre budget.
                            </p>
                        </div>

                        {/* Étape 3 */}
                        <div className="bg-white rounded-2xl shadow-md p-8 transition-all duration-300 group hover:bg-primary">
                            <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-white">
                                <span className="text-primary group-hover:text-white">Étape 3</span> – Mise en place d’une équipe dédiée
                            </h3>
                            <p className="text-muted-foreground leading-relaxed mb-2 group-hover:text-white">
                                Nous sélectionnons et formons des conseillers spécialisés selon votre secteur
                                (B2B, B2C, e-commerce, assurances, etc.).
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-2 group-hover:text-white">
                                Chaque client dispose d’une équipe dédiée, supervisée par un chef de projet qui garantit
                                la qualité et la performance.
                            </p>
                        </div>

                        {/* Étape 4 */}
                        <div className="bg-white rounded-2xl shadow-md p-8 transition-all duration-300 group hover:bg-primary">
                            <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-white">
                                <span className="text-primary group-hover:text-white">Étape 4</span> – Lancement de vos campagnes
                            </h3>
                            <p className="text-muted-foreground leading-relaxed mb-2 group-hover:text-white">
                                Vos opérations démarrent rapidement :
                            </p>
                            <ul className="list-disc list-inside leading-relaxed mb-2 group-hover:text-white">
                                <li>Appels sortants : téléprospection, qualification de leads, prise de rendez-vous</li>
                                <li>Appels entrants : service après-vente, hotline, support client multilingue</li>
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mb-2 group-hover:text-white">
                                Nous mettons en place des outils de suivi pour garantir la fluidité des campagnes.
                            </p>
                        </div>

                        {/* Étape 5 */}
                        <div className="bg-white rounded-2xl shadow-md p-8 transition-all duration-300 group hover:bg-primary lg:col-span-2">
                            <h3 className="text-xl font-semibold mb-4 text-card-foreground group-hover:text-white">
                                <span className="text-primary group-hover:text-white">Étape 5</span> – Suivi et optimisation continue
                            </h3>
                            <p className="text-muted-foreground leading-relaxed mb-2 group-hover:text-white">
                                Nous assurons un reporting détaillé et régulier : taux de décroché, durée moyenne des
                                appels, satisfaction client, taux de conversion.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-2 group-hover:text-white">
                                Ces données nous permettent d’ajuster en permanence la stratégie afin d’améliorer vos
                                résultats et votre retour sur investissement (ROI).
                            </p>
                        </div>
                    </div>
                </section>
                <FAQSection />
            </div>

            <div>
                <Footer />
            </div>
        </>
    );
}
