
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

import { Product } from "@/types/product";

const API = "http://localhost:4000";

export default function CategoryPage() {
    const params = useParams();

    const category = decodeURIComponent(
        params.category as string
    );

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadCategoryProducts() {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `${API}/products/category/${encodeURIComponent(category)}`
                );

                setProducts(response.data.data);
            } catch (err: any) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load category products"
                );
            } finally {
                setLoading(false);
            }
        }

        loadCategoryProducts();
    }, [category]);

    if (loading) {
        return (
            <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-8 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
                <p className="text-center text-gray-500 dark:text-gray-400">
                    Loading...
                </p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-8 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
                <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                    {error}
                </div>

                <Link
                    href="/products"
                    className="mt-5 inline-block text-brand hover:text-brand-dark hover:underline"
                >
                    Back to products
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-8 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-10 lg:px-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
                    {category} Products
                </h1>

                <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Browse products in the {category} category.
                </p>

                <Link
                    href="/products"
                    className="mt-4 inline-block text-sm font-semibold text-brand transition hover:text-brand-dark hover:underline"
                >
                    ← Back to products
                </Link>
            </div>

            {products.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-12 text-center dark:border-gray-700 dark:bg-gray-900">
                    <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                        No products in this category
                    </h2>

                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Try another category.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                        >
                            <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-100">
                                {product.name}
                            </h2>

                            <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                                Category: {product.category}
                            </p>

                            <p className="mb-2 text-lg font-semibold text-brand">
                                Price: ${Number(product.price).toFixed(2)}
                            </p>

                            <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
                                Stock: {product.stock}
                            </p>

                            <Link
                                href={`/products/${product.id}`}
                                className="inline-block rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
