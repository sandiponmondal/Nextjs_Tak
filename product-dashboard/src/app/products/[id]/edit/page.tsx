
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

import ProductForm from "@/custom_components/ProductForm";
import { Product, ProductFormData } from "@/types/product";

const API = "http://localhost:4000";

export default function EditProductPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProduct() {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(`${API}/products/${id}`);
                setProduct(response.data.data);
            } catch (err: any) {
                setError(
                    err.response?.data?.message || "Product not found"
                );
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
    }, [id]);

    async function updateProduct(data: ProductFormData) {
        try {
            await axios.put(`${API}/products/${id}`, data);
            router.push(`/products/${id}`);
        } catch (err) {
            throw err;
        }
    }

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
            <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-8 lg:p-10">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
                        Edit Product
                    </h1>

                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                        Update the information for {product.name}.
                    </p>
                </div>

                <ProductForm
                    initialValues={product}
                    onSubmit={updateProduct}
                />
            </div>
        </main>
    );
}
