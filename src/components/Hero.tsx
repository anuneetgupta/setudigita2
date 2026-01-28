"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-14 pb-20 sm:pt-24 sm:pb-32 lg:pb-40">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.purple.500),theme(colors.slate.900))] opacity-20" />
            <div className="absolute top-0 right-0 -z-10 opacity-30 blur-3xl overflow-visible">
                <div className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20"
                    style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
                    <motion.div
                        className="lg:col-span-7 text-center lg:text-left"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.h1
                            className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Building <span className="premium-gradient-text">Future-Ready</span> Digital Experiences
                        </motion.h1>

                        <motion.p
                            className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto lg:mx-0"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            Elevate your brand with high-performance websites, stunning designs, and seamless user experiences tailored for growth.
                        </motion.p>

                        <motion.div
                            className="mt-10 flex items-center justify-center lg:justify-start gap-x-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                        >
                            <Link
                                href="/login"
                                className="group relative rounded-full bg-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 transition-all overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Started <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </span>
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-purple-600 to-indigo-600 transition-transform duration-300 ease-out" />
                            </Link>
                            <Link href="#services" className="text-sm font-semibold leading-6 text-white hover:text-purple-300 transition-colors">
                                Learn more <span aria-hidden="true">→</span>
                            </Link>
                        </motion.div>

                        <motion.div
                            className="mt-10 flex items-center justify-center lg:justify-start gap-x-8 text-slate-400 text-xs sm:text-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                        >
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-purple-500 h-4 w-4" /> Modern Tech Stack
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-purple-500 h-4 w-4" /> SEO Optimized
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-purple-500 h-4 w-4" /> 24/7 Support
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hidden lg:block lg:col-span-5 relative mt-16 lg:mt-0"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        {/* Abstract Floating Elements */}
                        <motion.div
                            className="absolute top-0 right-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                            animate={{
                                y: [0, 20, 0],
                                scale: [1, 1.1, 1],
                            }}
                            transition={{ duration: 7, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute -bottom-8 -left-8 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                            animate={{
                                y: [0, -30, 0],
                                scale: [1, 1.2, 1],
                            }}
                            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
                        />

                        <div className="relative rounded-2xl bg-slate-800/50 border border-white/10 p-2 shadow-2xl glass-panel">
                            <div className="rounded-xl bg-slate-900/90 p-4 aspect-[4/3] flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg mb-4 animate-float">
                                        <span className="text-3xl">✨</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1">Premium Design</h3>
                                    <p className="text-sm text-slate-400">Crafted with precision</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
