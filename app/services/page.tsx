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
import { Globe, BarChart, } from "lucide-react";
import LogoSlider from "./logoSlider";


const services = [
    {
        icon: PhoneCall,
        title: "Émission d’appels",
        description:
            "Grâce à notre expertise en téléprospection externalisée au Maroc, nous développons vos campagnes de marketing téléphonique, assurons la génération de leads qualifiés et optimisons vos rendez-vous pour un maximum de résultats.",
    },
    {
        icon: PhoneIncoming,
        title: "Réception d’appels ",
        description: "Nous assurons la gestion complète de vos appels entrants : réclamations, assistance technique, suivi après-vente et demandes diverses. Nous garantissons une prise en charge rapide et une relation client de qualité.",
    },
    {
        icon: Headphones,
        title: "Support client multilingue",
        description: "Nos équipes accompagnent vos clients dans plusieurs langues et sur tous les canaux — téléphone, chat en ligne, email et messageries instantanées — pour offrir une expérience fluide et renforcer votre image à l’international.",

    },
    {
        icon: BarChart3,
        title: "Reporting & suivi de performance",
        description: "Nous fournissons des tableaux de bord détaillés et des rapports personnalisés : taux de décroché, temps moyen de traitement, taux de conversion et satisfaction client, pour optimiser vos résultats.",
    },
    {
        icon: Shield,
        title: "Sécurité & conformité",
        description: "Nous garantissons la sécurité des données et la confidentialité des informations clients selon les normes internationales (RGPD). Nos infrastructures assurent un outsourcing performant et sécurisé.",
    },
    {
        icon: Clock,
        title: "Disponibilité 24/7",
        description: "Nous assurons une disponibilité continue 24h/24 et 7j/7 pour garantir une assistance sans interruption et renforcer la fidélisation client.",
    },
]


export default function InfogaePage() {
    return (
        <>
            <div className="px-4 md:px-20 py-16 bg-gray-100">
                <div>
                    <Header />
                    {/* <section className="relative bg-gradient-to-r rounded- py-20">
                        <div className="max-w-6xl mx-auto text-center px-6">
                            <h1 className="text-4xl md:text-5xl text-primary font-bold mb-4">
                               Services
                            </h1>
                            <p className="text-lg md:text-xl mb-8 text-gray">
                                Chez Call GAE, nous accompagnons les entreprises dans la gestion complète de leur relation client, depuis la prospection commerciale jusqu’au support après-vente. Nos équipes de téléconseillers qualifiés travaillent en étroite collaboration avec vous pour comprendre vos objectifs et offrir des solutions sur mesure.
                            </p>
                            <a
                                href="/contact"
                                className="bg-primary text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
                            >
                                Contactez-nous
                            </a>
                        </div>
                    </section> */}

                    {/* <section className="max-w-5xl mx-auto py-20 px-6 text-center space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Des solutions complètes pour votre relation client
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            Chez <strong>Call GAE</strong>, nous accompagnons les entreprises dans la gestion complète de leur relation client,
                            depuis la prospection commerciale jusqu’au support après-vente. Nos équipes de téléconseillers qualifiés
                            travaillent en étroite collaboration avec vous pour comprendre vos objectifs et offrir des solutions sur mesure.
                        </p>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            Grâce à notre expérience dans différents secteurs d’activité, nous assurons un service fluide, professionnel et
                            conforme aux meilleures pratiques du marché. Notre objectif est simple : <strong>améliorer l’expérience client</strong>,
                            <strong> renforcer votre image de marque</strong> et <strong>augmenter vos résultats commerciaux</strong>.
                        </p>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            Que vous cherchiez à externaliser vos appels, à mettre en place un centre de support multilingue, ou à suivre vos
                            performances en temps réel, <strong>Call GAE</strong> met à votre disposition des solutions fiables, évolutives et
                            sécurisées.
                        </p>
                    </section> */}
                </div>
            </div>

            <div className="px-4 md:px-20  bg-gray-100">
                <section id="services" className="py-5 bg-gray-100">
                    <div className="container mx-auto px-4">
                        <div className="mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6 text-primary">Nos services principaux</h2>
                            <p className="text-xl text-muted-foreground max-w-3xl text-pretty">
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
            </div>
            <LogoSlider />
            {/* CTA */}
            <div className="px-2 md:px-20 py-16 bg-gray-100">
                <div className="mx-auto text-center bg-primary text-primary-foreground rounded-2xl p-10 shadow-lg mb-16">
                    <h2 className="text-2xl font-bold mb-4">Vous cherchez à améliorer votre service client ?</h2>
                    <p className="mb-6">Réduisez vos coûts et boostez vos ventes avec Call GAE.</p>
                    <Link href="/#contact" passHref>
                        <Button size="lg" variant="secondary">
                            Demandez un devis gratuit
                        </Button>
                    </Link>
                </div>
            </div>





            <div>
                <Footer />
            </div>
        </>
    );
}
