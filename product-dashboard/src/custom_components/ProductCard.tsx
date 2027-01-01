import Link from "next/link";
import { Product } from "@/types/product";

type ProductCardProps = {
    product: Product;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

export default function ProductCard({
    product,
    onToggle,
    onDelete,
}: ProductCardProps) {
    return (
        <div className={`rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900 ${!product.isActive ? "opacity-60" : ""}`}>
            <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">
                {product.name}
            </h2>

            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <p>
                    <strong>Category:</strong> {product.category}
                </p>

                <p>
                    <strong>Price:</strong> ${Number(product.price).toFixed(2)}
                </p>

                <p>
                    <strong>Stock:</strong> {product.stock}
                </p>

                <p>
                    <strong>Description:</strong>{" "}
                    {product.description || "No description"}
                </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        product.isActive
                            ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                            : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                    }`}
                >
                    {product.isActive ? "Active" : "Inactive"}
                </span>

                {product.stock < 10 && (
                    <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700 dark:bg-red-950 dark:text-red-300">
                        Low stock
                    </span>
                )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                <Link
                    href={`/products/${product.id}`}
                    className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900"
                >
                    View Details
                </Link>

                <button
                    className="rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
                    onClick={() => onToggle(product.id)}
                >
                    Toggle Active
                </button>

                <button
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                    onClick={() => onDelete(product.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}