"use client";

import { CheckCircle } from "lucide-react";
import { FadeIn, FadeInStagger } from "@/components/FadeIn";
import { motion } from "framer-motion";

const benefits = [
    "Business-focused, clean design",
    "Ethical and reliable SEO strategies",
    "Clear, jargon-free communication",
    "Long-term support and maintenance",
    "Built for real business needs",
    "Affordable packages for small businesses",
];

export default function WhyChooseUs() {
    return (
        <section id="why-choose-us" className="py-24 relative overflow-hidden">

            <div className="absolute bottom-0 left-0 -translate-x-12 translate-y-12 opacity-20 z-0">
                <div className="w-96 h-96 rounded-full bg-blue-600 blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <FadeIn>
                        <h2 className="text-base font-semibold leading-7 text-purple-400">Why Choose Setu Digital</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            A partner you can <span className="premium-gradient-text">Trust</span>.
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-300">
                            We don't just build websites; we build long-term relationships.
                        </p>
                    </FadeIn>
                </div>
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <FadeInStagger className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2 lg:gap-y-16">
                        {benefits.map((benefit) => (
                            <motion.div
                                key={benefit}
                                className="relative pl-16 group"
                                variants={{
                                    hidden: { opacity: 0, x: -20 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                            >
                                <div className="text-base font-semibold leading-7 text-white">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-white transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-purple-500/30">
                                        <CheckCircle className="h-5 w-5" aria-hidden="true" />
                                    </div>
                                    {benefit}
                                </div>
                            </motion.div>
                        ))}
                    </FadeInStagger>
                </div>
            </div>
        </section>
    );
}
