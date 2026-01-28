"use client";

import { FadeIn, FadeInStagger } from "@/components/FadeIn";
import { motion } from "framer-motion";

const steps = [
    {
        name: "Understand",
        description: "We listen to your business needs and goals first.",
    },
    {
        name: "Plan & Design",
        description: "We create a clear plan and design tailored to your brand.",
    },
    {
        name: "Develop",
        description: "We build your site using reliable, modern technologies.",
    },
    {
        name: "Optimize",
        description: "We ensure your site is fast, mobile-friendly, and SEO-ready.",
    },
    {
        name: "Support",
        description: "We provide ongoing support to keep your site running smoothly.",
    },
];

export default function HowWeWork() {
    return (
        <section id="process" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <FadeIn>
                        <h2 className="text-base font-semibold leading-7 text-purple-400">Our Process</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Streaming Success from <span className="premium-gradient-text">Start to Finish</span>.
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-300">
                            We follow a simple, transparent process to deliver the best results for your business.
                        </p>
                    </FadeIn>
                </div>
                <div className="mx-auto max-w-2xl lg:max-w-5xl">
                    <div className="relative">
                        {/* Connector Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0 rounded-full">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                                viewport={{ once: true }}
                                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                            />
                        </div>

                        <FadeInStagger className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={step.name}
                                    className="flex flex-col items-center text-center glass-panel md:bg-slate-900 md:border-2 md:border-purple-500/30 p-6 md:p-4 rounded-xl shadow-lg"
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white mb-4 ring-4 ring-slate-900 z-10 font-bold">
                                        {index + 1}
                                    </div>
                                    <h3 className="text-lg font-bold leading-7 text-white">{step.name}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
                                </motion.div>
                            ))}
                        </FadeInStagger>
                    </div>
                </div>
            </div>
        </section>
    );
}
