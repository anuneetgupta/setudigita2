import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Setu Digital | Reliable Digital Solutions for Small Businesses",
    description: "Setu Digital helps small and local businesses build a strong, reliable online presence with professional website design and support.",
};

import AuthContext from "@/app/context/AuthContext";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
                <AuthContext>{children}</AuthContext>
            </body>
        </html>
    );
}
