
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

import PriceStockForm from "@/custom_components/PriceStockForm";
import { Product } from "@/types/product";

const API = "http://localhost:4000";

export default function ProductDetailsPage() {
    const params = useParams();
    const id = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadProduct() {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(`${API}/products/${id}`);
            setProduct(response.data.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Product not found");
        } finally {
            setLoading(false);
        }
    }

    async function updatePriceStock(price: number, stock: number) {
        try {
            const response = await axios.patch(
                `${API}/products/${id}`,
                { price, stock }
            );

            setProduct(response.data.data);
        } catch (err) {
            throw err;
        }
    }

    async function toggleActive() {
        try {
            const response = await axios.patch(
                `${API}/products/${id}/toggle`
            );

            setProduct(response.data.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Toggle failed");
        }
    }

    useEffect(() => {
        loadProduct();
    }, [id]);

    if (loading) {
        return (
            <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
                <p className="py-8 text-center text-gray-500 dark:text-gray-400">
                    Loading...
                </p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
                <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                    {error}
                </div>

                <Link
                    href="/products"
                    className="mt-5 inline-block font-semibold text-brand hover:text-brand-dark hover:underline"
                >
                    Back to products
                </Link>
            </main>
        );
    }

    if (!product) {
        return (
            <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 lg:px-8">
                <p className="text-center text-gray-600 dark:text-gray-400">
                    Product not found
                </p>
            </main>
        );
    }

    return (
        <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-8 text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-12 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-8">
                    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
                                {product.name}
                            </h1>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Product ID: {product.id}
                            </p>
                        </div>

                        <span
                            className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                                product.isActive
                                    ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                                    : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                            }`}
                        >
                            {product.isActive ? "Active" : "Inactive"}
                        </span>
                    </div>

                    <div className="space-y-4 text-sm sm:text-base">
                        <div>
                            <p className="font-semibold text-gray-900 dark:text-gray-100">
                                Description
                            </p>
                            <p className="mt-1 break-words text-gray-600 dark:text-gray-400">
                                {product.description || "No description"}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <p className="font-semibold text-gray-900 dark:text-gray-100">
                                    Price
                                </p>
                                <p className="mt-1 text-brand">
                                    ${Number(product.price).toFixed(2)}
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold text-gray-900 dark:text-gray-100">
                                    Stock
                                </p>
                                <p className="mt-1 text-gray-600 dark:text-gray-400">
                                    {product.stock}
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold text-gray-900 dark:text-gray-100">
                                    Category
                                </p>
                                <p className="mt-1 text-gray-600 dark:text-gray-400">
                                    {product.category}
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold text-gray-900 dark:text-gray-100">
                                    Created
                                </p>
                                <p className="mt-1 break-words text-gray-600 dark:text-gray-400">
                                    {product.createdAt}
                                </p>
                            </div>

                            <div className="sm:col-span-2">
                                <p className="font-semibold text-gray-900 dark:text-gray-100">
                                    Last Updated
                                </p>
                                <p className="mt-1 break-words text-gray-600 dark:text-gray-400">
                                    {product.updatedAt}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <button
                            type="button"
                            onClick={toggleActive}
                            className="w-full rounded-lg bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark sm:w-auto"
                        >
                            Toggle Active
                        </button>

                        <Link
                            href={`/products/${product.id}/edit`}
                            className="w-full rounded-lg border border-brand px-5 py-3 text-center font-semibold text-brand transition hover:bg-blue-50 dark:hover:bg-gray-800 sm:w-auto"
                        >
                            Edit Product
                        </Link>
                    </div>
                </section>

                <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-8">
                    <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100 sm:text-2xl">
                        Update Price and Stock
                    </h2>

                    <PriceStockForm
                        price={product.price}
                        stock={product.stock}
                        onUpdate={updatePriceStock}
                    />
                </section>
            </div>

            <Link
                href="/products"
                className="mt-6 inline-block font-semibold text-brand transition hover:text-brand-dark hover:underline"
            >
                ← Back to products
            </Link>
        </main>
    );
}
