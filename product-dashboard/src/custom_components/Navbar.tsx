"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const isDark = savedTheme === "dark";

        setDarkMode(isDark);
        document.documentElement.classList.toggle("dark", isDark);
    }, []);

    function toggleTheme() {
        const nextTheme = !darkMode;

        setDarkMode(nextTheme);
        document.documentElement.classList.toggle("dark", nextTheme);
        localStorage.setItem("theme", nextTheme ? "dark" : "light");
    }

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
    ];

    return (
        <nav className="bg-brand text-white shadow-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="text-xl font-bold"
                    onClick={() => setMenuOpen(false)}
                >
                    Product Inventory
                </Link>

                <div className="hidden items-center gap-6 md:flex">
                    {links.map((link) => {
                        const active =
                            link.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(link.href);

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`rounded-md px-3 py-2 font-medium transition ${
                                    active
                                        ? "bg-white text-brand"
                                        : "text-white hover:bg-brand-dark"
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="rounded-md border border-white px-3 py-2 text-sm font-medium transition hover:bg-brand-dark"
                    >
                        {darkMode ? "Light Mode" : "Dark Mode"}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-md border border-white px-3 py-2 text-sm font-medium transition hover:bg-brand-dark md:hidden"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? "Close" : "Menu"}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="flex flex-col gap-2 border-t border-white/20 px-4 py-3 md:hidden">
                    {links.map((link) => {
                        const active =
                            link.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(link.href);

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={`rounded-md px-3 py-2 font-medium transition ${
                                    active
                                        ? "bg-white text-brand"
                                        : "text-white hover:bg-brand-dark"
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>
            )}
        </nav>
    );
}