import Link from "next/link";
export default function Navbar() {

    const links = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "About", path: "/about" },
        { name: "Help", path: "/help" }
    ];

    return (
        <nav className="navbar">

            <h2 className="productNav">Product Dashboard</h2>

            <div className="nav-links">

                {links.map((link) => (
                    <Link
                        key={link.path}
                        href={link.path}
                        className="nav-link"
                    >
                        {link.name}
                    </Link>
                ))}

            </div>

        </nav>
    );
}