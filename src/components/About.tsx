import { FadeIn } from "@/components/FadeIn";

export default function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <FadeIn>
                        <h2 className="text-base font-semibold leading-7 text-purple-400">About Setu Digital</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Empowering Growth Through <span className="premium-gradient-text">Digital Excellence</span>
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="mt-8 p-6 glass-panel rounded-2xl">
                            <p className="text-lg leading-8 text-slate-300">
                                At Setu Digital, we believe that every business deserves a world-class online presence. We blend <span className="text-white font-semibold">stunning aesthetics</span> with <span className="text-white font-semibold">robust technology</span> to build websites that don't just look good—they perform. No jargon, no hidden complexities—just results-driven digital solutions tailored for you.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
