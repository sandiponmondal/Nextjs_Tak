"use client";

import { useState } from "react";
import {
    Product,
    ProductFormData,
} from "@/types/product";

type ProductFormProps = {
    initialValues?: Product;
    onSubmit: (data: ProductFormData) => Promise<void>;
};

export default function ProductForm({
    initialValues,
    onSubmit,
}: ProductFormProps) {
    const [name, setName] = useState(initialValues?.name || "");
    const [description, setDescription] = useState(
        initialValues?.description || ""
    );
    const [price, setPrice] = useState(
        initialValues ? String(initialValues.price) : ""
    );
    const [stock, setStock] = useState(
        initialValues ? String(initialValues.stock) : ""
    );
    const [category, setCategory] = useState(
        initialValues?.category || ""
    );
    const [isActive, setIsActive] = useState(
        initialValues?.isActive ?? true
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        const data: ProductFormData = {
            name,
            price: Number(price),
            category,
            isActive,
        };

        if (initialValues) {
            data.description = description;
            data.stock = Number(stock);
        } else {
            if (description.trim() !== "") {
                data.description = description;
            }

            if (stock.trim() !== "") {
                data.stock = Number(stock);
            }
        }

        try {
            setLoading(true);
            await onSubmit(data);
        } catch (err: any) {
            const message = err.response?.data?.message;

            setError(
                Array.isArray(message)
                    ? message.join(", ")
                    : message || "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    const inputClass =
        "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 invalid:border-red-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500";

    const labelClass =
        "block text-sm font-medium text-gray-700 dark:text-gray-300";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label htmlFor="name" className={labelClass}>
                    Product Name
                </label>
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                    required
                />
            </div>

            <div>
                <label htmlFor="description" className={labelClass}>
                    Description
                </label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={inputClass}
                    rows={4}
                />
            </div>

            <div>
                <label htmlFor="price" className={labelClass}>
                    Price
                </label>
                <input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className={inputClass}
                    required
                />
            </div>

            <div>
                <label htmlFor="stock" className={labelClass}>
                    Stock
                </label>
                <input
                    id="stock"
                    type="number"
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className={inputClass}
                />
            </div>

            <div>
                <label htmlFor="category" className={labelClass}>
                    Category
                </label>
                <input
                    id="category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                    required
                />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="h-4 w-4 accent-brand"
                />
                Active
            </label>

            {error && (
                <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
                {loading
                    ? "Submitting..."
                    : initialValues
                    ? "Update Product"
                    : "Create Product"}
            </button>
        </form>
    );
}