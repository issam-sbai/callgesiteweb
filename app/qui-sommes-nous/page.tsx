// app/infogae/page.tsx
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import TeamSection from "@/components/teamSection";
import { Button } from "@/components/ui/button";
import { Target, Users, ShieldCheck, Headphones, CheckCircle2, Star, Check, Timer, Phone, Apple, PhoneCall, User } from "lucide-react";
import Link from "next/link";

export default function InfogaePage() {
    return (
        <>
            <div className="px-2 md:px-20 py-16 bg-gray-100">
                <div>
                    <Header />
                </div>

                {/* INTRO */}
                <div className="mx-auto mb-20 mt-16 ">
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-10">
                        {/* Text Section */}
                        <div>
                            <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight mb-5" ><span className="text-primary">Qui Sommes-nous ?</span></h1>
                            <p className="text-lg text-gray-700 leading-relaxed ">
                                <span className="font-semibold text-primary">Chez Call GAE</span>, nous croyons qu’un service client réactif et de qualité est essentiel pour fidéliser vos clients et développer vos ventes.
                                Basés à Casablanca (Maroc), nous sommes spécialisés dans l’outsourcing et l’externalisation de services clients, en proposant des solutions flexibles, modernes et performantes adaptées aux besoins des entreprises locales et internationales


                            </p>
                            <br />
                            <ul className="text-lg text-gray-700 leading-relaxed space-y-4">
                                <li className="flex items-start">
                                    <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="ml-3">Centre d’appel basé au Maroc, compétitif et orienté qualité</span>
                                </li>
                                <li className="flex items-start">
                                    <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="ml-3">Disponibilité 24/7 pour une relation client continue</span>
                                </li>
                                <li className="flex items-start">
                                    <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="ml-3">Expertise multilingue (français, anglais, arabe...)</span>
                                </li>
                                <li className="flex items-start">
                                    <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="ml-3">Solutions flexibles et sur mesure</span>
                                </li>
                                <li className="flex items-start">
                                    <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="ml-3">Tarifs compétitifs pour un service premium accessible</span>
                                </li>
                            </ul>

                        </div>

                        {/* Image Section */}
                        <div className="flex justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1560264280-88b68371db39?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Équipe Call GAE"
                                className="rounded-xl shadow-lg w-full"
                            />
                        </div>
                    </div>
                </div>

                {/* Nos valeurs */}
                <div className="mx-auto mb-20">
                    <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center text-primary">Nos valeurs</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                            <Star className="w-10 h-10 text-primary mx-auto mb-3" />
                            <h3 className="font-semibold text-lg">Excellence</h3>
                            <p className="text-gray-700">Un service client irréprochable et mesurable.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                            <Users className="w-10 h-10 text-primary mx-auto mb-3" />
                            <h3 className="font-semibold text-lg">Proximité</h3>
                            <p className="text-gray-700">Comprendre vos besoins et anticiper vos attentes.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                            <ShieldCheck className="w-10 h-10 text-primary mx-auto mb-3" />
                            <h3 className="font-semibold text-lg">Innovation</h3>
                            <p className="text-gray-700">Utiliser les meilleures technologies pour plus d’efficacité.</p>
                        </div>
                        <div className="p-6 bg-white rounded-xl shadow-sm text-center">
                            <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-3" />
                            <h3 className="font-semibold text-lg">Confiance</h3>
                            <p className="text-gray-700">Des relations durables, transparentes et performantes.</p>
                        </div>
                    </div>
                </div>

                {/* Notre expertise */}
                <div className="py-5">
                    <div className="mx-auto  ">
                        <div className="mx-auto max-w-2xl mb-5 lg:text-center">
                            <h2 className="text-4xl font-bold text-gray-900 mb-5 text-center text-primary">Notre expertise</h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Avec plus de 500 clients satisfaits, Call GAE est aujourd’hui reconnu comme un acteur majeur de l’outsourcing au Maroc.
                            </p>

                        </div>
                        <div className="mx-auto mt-10 px-4 sm:px-6 lg:px-8">

                            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                                {/* Feature Item */}
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-gray-900 font-semibold">
                                        L’émission d’appels (téléprospection, prise de rendez-vous, génération de leads)
                                    </p>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary">
                                        <PhoneCall className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-gray-900 font-semibold">
                                        La réception d’appels (SAV, hotline, support technique)
                                    </p>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary">
                                        <User className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-gray-900 font-semibold">
                                        Le support client multicanal et en plusieurs langues
                                    </p>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary">
                                        <Timer className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-gray-900 font-semibold">
                                        Lancement de vos campagnes
                                    </p>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary">
                                        <Star className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-gray-900 font-semibold">
                                        Le reporting et le suivi des performances (KPI)
                                    </p>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary">
                                        <Users className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-gray-900 font-semibold">
                                        La sécurité et la conformité (RGPD, ISO 9001:2015)
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* team */}
                <div id="team" className="mx-auto ">
                    <TeamSection />
                </div>

                {/* CTA */}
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
