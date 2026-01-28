"use client";

import { LayoutTemplate, Search, Smartphone, Wrench } from "lucide-react";
import { FadeIn, FadeInStagger } from "@/components/FadeIn";
import { motion } from "framer-motion";

const services = [
    {
        title: "Website Design & Development",
        description: "Professional, responsive websites built to represent your brand and convert visitors.",
        icon: LayoutTemplate,
    },
    {
        title: "Digital Presence & Visibility",
        description: "Get found online easily with Google Business Profile setup and local listing management.",
        icon: Smartphone,
    },
    {
        title: "Search Engine Optimization (SEO)",
        description: "Ethical strategies to help your business rank higher in search results naturally.",
        icon: Search,
    },
    {
        title: "Maintenance & Support",
        description: "We handle the updates and technical issues so you can focus on running your business.",
        icon: Wrench,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 relative">
            <div className="absolute inset-0 -z-10 bg-slate-900/50" />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <FadeIn>
                        <h2 className="text-base font-semibold leading-7 text-purple-400">Our Services</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Everything you need to <span className="premium-gradient-text">Dominate Online</span>.
                        </p>
                    </FadeIn>
                </div>
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <FadeInStagger className="grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-2">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                className="flex flex-col glass-panel p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/20">
                                    <service.icon className="h-7 w-7" aria-hidden="true" />
                                </div>
                                <div className="flex flex-col flex-1">
                                    <h3 className="text-xl font-bold leading-7 text-white group-hover:text-purple-300 transition-colors">{service.title}</h3>
                                    <p className="mt-4 flex flex-auto text-base leading-7 text-slate-300">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </FadeInStagger>
                </div>
            </div>
        </section>
    );
}
