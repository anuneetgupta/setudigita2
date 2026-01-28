import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import HowWeWork from "@/components/HowWeWork";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col">
            <Header />
            <Hero />
            <About />
            <Services />
            <HowWeWork />
            <WhyChooseUs />
            <Contact />
            <Footer />
        </main>
    );
}
