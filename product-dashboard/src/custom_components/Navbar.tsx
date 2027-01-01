
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },

    ];

    return (
        <nav className="bg-brand text-white">

            <h2 className="productNav">Product Inventory</h2>

            <div className="nav-links">

                {links.map((link) => {
                    const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="nav-link"
                    >
                        {link.name}
                    </Link>
          ); })}

            </div>

        </nav>
    );
}