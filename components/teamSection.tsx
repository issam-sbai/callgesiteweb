"use client";

import { Users, Headphones, Globe, Star } from "lucide-react";

const team = [
    {
        name: "Issam Sbai",
        role: "CEO & Fondateur",
        image: "https://i.pinimg.com/736x/1b/02/6b/1b026ba7395e9d5eef19eafcdf90df51.jpg", // mets tes vraies images dans /public/team/
        icon: <Star className="w-5 h-5 text-primary" />,
    },
    {
        name: "Amal B.",
        role: "Responsable Support Client",
        image: "https://www.denverheadshotco.com/wp-content/uploads/2023/05/Small-Denver-Headshot-Co005-scaled.jpg",
        icon: <Headphones className="w-5 h-5 text-primary" />,
    },
    {
        name: "Youssef M.",
        role: "Manager Opérations",
        image: "https://www.denverheadshotco.com/wp-content/uploads/2023/05/Denver-Headshot-Co-0013-SMALL.jpg",
        icon: <Users className="w-5 h-5 text-primary" />,
    },
    {
        name: "Sara K.",
        role: "Chargée de clientèle",
        image: "https://www.denverheadshotco.com/wp-content/uploads/2023/05/20.12.05-DHCo-Julia-Rice-2140-Delaware-CO-0469-edit-scaled.jpg",
        icon: <Globe className="w-5 h-5 text-primary" />,
    },
];

export default function TeamSection() {
    return (
        <section className="py-20 bg-muted/30">
            <div className="mx-auto text-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center text-primary">Notre Équipe</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {team.map((member, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-primary/20"
                            />
                            <h3 className="text-xl font-semibold text-gray-900">
                                {member.name}
                            </h3>
                            <p className="text-gray-600 flex items-center justify-center gap-2 mt-2">
                                {member.icon} {member.role}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
