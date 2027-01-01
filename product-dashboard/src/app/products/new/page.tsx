"use client";

import { useRouter } from "next/navigation";
import axios from "axios";

import ProductForm from "@/custom_components/ProductForm";
import { ProductFormData } from "@/types/product";

const API = "http://localhost:4000";

export default function NewProductPage() {
    const router = useRouter();

    async function createProduct(data: ProductFormData) {
        try {
            await axios.post(`${API}/products`, data);
            router.push("/products");
        } catch (err) {
            throw err;
        }
    }

    return (
        <main className="mx-auto min-h-screen w-full max-w-7xl bg-white px-4 py-8 text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-12 lg:px-8">
            <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-8 lg:p-10">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
                        Add New Product
                    </h1>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                        Enter the product information below.
                    </p>
                </div>

                <ProductForm onSubmit={createProduct} />
            </div>
        </main>
    );
}