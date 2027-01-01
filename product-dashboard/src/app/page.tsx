"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

import { Product } from "@/types/product";

const API = "http://localhost:4000";

export default function HomePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get(`${API}/products`);
                setProducts(response.data.data);
            } catch (err: any) {
                setError(
                    err.response?.data?.message || "Failed to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock),
        0
    );

    return (
        <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-10 text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-14 lg:px-8">
            <section className="mb-10 rounded-2xl bg-blue-50 px-5 py-10 text-center dark:bg-gray-900 sm:px-10 sm:py-14">
                <h1 className="text-3xl font-bold leading-tight text-brand sm:text-4xl lg:text-5xl">
                    Product Inventory Dashboard
                </h1>

                <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 dark:text-gray-300 sm:text-lg">
                    Manage your products in one place. Track inventory,
                    monitor active products, and keep everything organized.
                </p>

                <Link
                    href="/products"
                    className="mt-7 inline-flex w-full items-center justify-center rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark sm:w-auto"
                >
                    Manage Products
                </Link>
            </section>

            {loading && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse rounded-xl border border-gray-200 bg-gray-100 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        >
                            <div className="mx-auto mb-4 h-10 w-20 rounded bg-gray-300 dark:bg-gray-700" />
                            <div className="mx-auto h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-center text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                    {error}
                </div>
            )}

            {!loading && !error && (
                <section>
                    <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-left">
                        Inventory Overview
                    </h2>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
                            <h3 className="text-4xl font-bold text-brand">
                                {totalProducts}
                            </h3>
                            <p className="mt-2 text-base font-medium text-gray-600 dark:text-gray-300">
                                Total Products
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
                            <h3 className="text-4xl font-bold text-green-600 dark:text-green-400">
                                {activeProducts}
                            </h3>
                            <p className="mt-2 text-base font-medium text-gray-600 dark:text-gray-300">
                                Active Products
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-900 sm:col-span-2 lg:col-span-1">
                            <h3 className="text-4xl font-bold text-purple-600 dark:text-purple-400">
                                {totalStock}
                            </h3>
                            <p className="mt-2 text-base font-medium text-gray-600 dark:text-gray-300">
                                Total Stock
                            </p>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}