"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginButton() {
    const { data: session } = useSession();

    if (session) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-300 hidden sm:inline-block">
                    Hi, {session.user?.name?.split(" ")[0]}
                </span>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => signOut()}
                    className="text-slate-300 hover:text-white hover:bg-white/10"
                >
                    Sign Out
                </Button>
            </div>
        );
    }

    return (
        <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-full bg-slate-100 text-slate-900 px-5 py-2 text-sm font-medium shadow-lg shadow-purple-500/20 transition-all hover:bg-white hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-purple-500 disabled:pointer-events-none disabled:opacity-50"
        >
            Sign In
        </Link>
    );
}
