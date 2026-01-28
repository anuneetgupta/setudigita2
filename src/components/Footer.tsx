import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative bg-black/20 text-slate-400 py-12 border-t border-white/10 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-white tracking-widest uppercase">Setu Digital</span>
                    </div>
                    <nav className="flex gap-8">
                        {["About", "Services", "Process", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-sm font-medium hover:text-white transition-colors"
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Setu Digital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
