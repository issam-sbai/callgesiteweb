import { Button } from "@/components/ui/button"
import { MapPin, Award, Users, TrendingUp } from "lucide-react"
import Link from "next/link"

export function InfoGae() {
    return (
        <section id="apropos" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <img
                                src="/modern-call-center-office-interior-in-casablanca.jpg"
                                alt="Bureau moderne Call GAE"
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
                            <h2 className="text-3xl md:text-5xl font-bold text-balance text-primary">
                                Qui sommes-nous ?
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Chez Call GAE, nous croyons qu’un service client réactif et professionnel est essentiel pour fidéliser vos clients et développer vos ventes.
                                Basés au Maroc, nous mettons à votre disposition :

                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                                <li>Une équipe de conseillers formés aux standards internationaux</li>
                                <li>Des infrastructures modernes et sécurisées</li>
                                <li>Des services flexibles et adaptés à vos besoins</li>
                            </ul>
                            <p className="text-muted-foreground leading-relaxed">
                                Avec plus de 500 clients satisfaits, Call GAE est aujourd’hui une référence en matière d’outsourcing et de centre de contact externalisé.
                            </p>
                        </div>

                        <Link href="/qui-sommes-nous" passHref>
                            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                En savoir plus
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
