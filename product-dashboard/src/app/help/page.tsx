
import Link from "next/link";

export default function HelpPage() {

    return (
        <main className="container">

            <h1>Help Center</h1>

            <p>
                Welcome to the Product Inventory Dashboard Help Center.
            </p>

            <h2>How to use this dashboard?</h2>

            <p>
                Visit the Products page to see all available products.
            </p>

            <p>
                Click View details to see complete product information.
            </p>

            <Link href="/products" className="back-link">
                Explore Products
            </Link>

        </main>
    );
}
