"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

import ProductCard from "@/custom_components/ProductCard";
import { Product } from "@/types/product";

const API = "http://localhost:4000";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadProducts() {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(`${API}/products`);
            setProducts(response.data.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to load products");
        } finally {
            setLoading(false);
        }
    }

    async function searchProducts() {
        try {
            setLoading(true);
            setError("");

            if (!keyword.trim()) {
                await loadProducts();
                return;
            }

            const response = await axios.get(`${API}/products/search`, {
                params: { keyword },
            });

            setProducts(response.data.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Search failed");
        } finally {
            setLoading(false);
        }
    }

    async function toggleProduct(id: number) {
        try {
            setError("");

            const response = await axios.patch(
                `${API}/products/${id}/toggle`
            );

            const updatedProduct = response.data.data;

            setProducts((previous) =>
                previous.map((product) =>
                    product.id === id ? updatedProduct : product
                )
            );
        } catch (err: any) {
            setError(err.response?.data?.message || "Toggle failed");
        }
    }

    async function deleteProduct(id: number) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            setError("");

            await axios.delete(`${API}/products/${id}`);

            setProducts((previous) =>
                previous.filter((product) => product.id !== id)
            );
        } catch (err: any) {
            setError(err.response?.data?.message || "Delete failed");
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    const categories = [
        ...new Set(products.map((product) => product.category)),
    ];

    return (
        <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-8 text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-10 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
                        All Products
                    </h1>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                        Manage and search your product inventory.
                    </p>
                </div>

                <Link
                    href="/products/new"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark sm:w-auto"
                >
                    + Add New Product
                </Link>
            </div>

            <div className="mb-8 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-6">
                <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-gray-100">
                    Search Products
                </h2>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                        type="text"
                        placeholder="Search product by name"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") searchProducts();
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
                    />

                    <button
                        type="button"
                        onClick={searchProducts}
                        disabled={loading}
                        className="w-full rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        Search
                    </button>
                </div>
            </div>

            <section className="mb-8">
                <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-gray-100">
                    Categories
                </h2>

                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <Link
                            key={category}
                            href={`/products/category/${encodeURIComponent(category)}`}
                            className="rounded-full border border-brand/30 bg-blue-50 px-4 py-2 text-sm font-medium text-brand transition hover:bg-brand hover:text-white dark:border-blue-400/30 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-brand"
                        >
                            {category}
                        </Link>
                    ))}

                    {categories.length === 0 && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            No categories available.
                        </p>
                    )}
                </div>
            </section>

            {error && (
                <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                    {error}
                </div>
            )}

            {loading && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse rounded-xl border border-gray-200 bg-gray-100 p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        >
                            <div className="mb-4 h-6 w-3/4 rounded bg-gray-300 dark:bg-gray-700" />
                            <div className="mb-3 h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
                            <div className="mb-3 h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
                            <div className="mb-5 h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
                            <div className="h-9 w-full rounded-lg bg-gray-300 dark:bg-gray-700" />
                        </div>
                    ))}
                </div>
            )}

            {!loading && !error && products.length === 0 && (
                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-12 text-center dark:border-gray-700 dark:bg-gray-900">
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                        No products yet
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Add a new product to get started.
                    </p>
                </div>
            )}

            {!loading && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onToggle={toggleProduct}
                            onDelete={deleteProduct}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}