"use client";

import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";

export default function Contact() {
    return (
        <section id="contact" className="py-24 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <FadeIn>
                        <h2 className="text-base font-semibold leading-7 text-purple-400">Contact Us</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Let's Start Your <span className="premium-gradient-text">Digital Journey</span>.
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-300">
                            Ready to build a reliable online presence? Fill out the form below.
                        </p>
                    </FadeIn>
                </div>
                <div className="mx-auto max-w-xl">
                    <FadeIn delay={0.2} className="glass-panel p-8 rounded-2xl">
                        <form className="grid grid-cols-1 gap-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold leading-6 text-slate-200">
                                    Name
                                </label>
                                <div className="mt-2.5">
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        autoComplete="given-name"
                                        className="block w-full rounded-lg border-0 bg-slate-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm sm:leading-6 transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold leading-6 text-slate-200">
                                    Email
                                </label>
                                <div className="mt-2.5">
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        autoComplete="email"
                                        className="block w-full rounded-lg border-0 bg-slate-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm sm:leading-6 transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="business-name" className="block text-sm font-semibold leading-6 text-slate-200">
                                    Business Name
                                </label>
                                <div className="mt-2.5">
                                    <input
                                        type="text"
                                        name="business-name"
                                        id="business-name"
                                        autoComplete="organization"
                                        className="block w-full rounded-lg border-0 bg-slate-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm sm:leading-6 transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold leading-6 text-slate-200">
                                    Message
                                </label>
                                <div className="mt-2.5">
                                    <textarea
                                        name="message"
                                        id="message"
                                        rows={4}
                                        className="block w-full rounded-lg border-0 bg-slate-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm sm:leading-6 transition-all"
                                        defaultValue={""}
                                    />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 shadow-lg shadow-purple-500/20">
                                    Send Message
                                </Button>
                            </div>
                        </form>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
