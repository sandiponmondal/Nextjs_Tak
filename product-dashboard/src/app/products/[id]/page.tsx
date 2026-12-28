
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export default async function ProductDetails({ params }: Props) {

    const { id } = await params;

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        notFound();
    }

    return (
        <main className="container">

            <h1>Product Details</h1>

            <div className="details-card">

                <h2>{product.name}</h2>

                <p>
                    <strong>ID:</strong> {product.id}
                </p>

                <p>
                    <strong>Name:</strong> {product.name}
                </p>

                <p>
                    <strong>Description:</strong>{" "}
                    {product.description ?? "No description"}
                </p>

                <p>
                    <strong>Price:</strong> ৳{product.price}
                </p>

                <p>
                    <strong>Stock:</strong> {product.stock}
                </p>

                <p>
                    <strong>Category:</strong> {product.category}
                </p>

                <p>
                    <strong>Status:</strong>{" "}
                    {product.isActive ? "Active" : "Inactive"}
                </p>

                <p>
                    <strong>Created At:</strong> {product.createdAt}
                </p>

                <p>
                    <strong>Updated At:</strong> {product.updatedAt}
                </p>

            </div>

            <Link href="/products" className="back-link">
                Back to products
            </Link>

        </main>
    );
}
