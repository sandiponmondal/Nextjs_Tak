"use client";

import { useState } from "react";

type PriceStockFormProps = {
    price: number | string;
    stock: number;
    onUpdate: (price: number, stock: number) => Promise<void>;
};

export default function PriceStockForm({
    price,
    stock,
    onUpdate,
}: PriceStockFormProps) {
    const [newPrice, setNewPrice] = useState(String(price));
    const [newStock, setNewStock] = useState(String(stock));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);
            await onUpdate(Number(newPrice), Number(newStock));
        } catch (err: any) {
            const message = err.response?.data?.message;

            setError(
                Array.isArray(message)
                    ? message.join(", ")
                    : message || "Update failed"
            );
        } finally {
            setLoading(false);
        }
    }

    const inputClass =
        "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Update Price and Stock
            </h3>

            <div>
                <label htmlFor="newPrice" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Price
                </label>
                <input
                    id="newPrice"
                    type="number"
                    step="0.01"
                    min="0"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className={inputClass}
                    required
                />
            </div>

            <div>
                <label htmlFor="newStock" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Stock
                </label>
                <input
                    id="newStock"
                    type="number"
                    min="0"
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className={inputClass}
                    required
                />
            </div>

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
                {loading ? "Updating..." : "Update"}
            </button>
        </form>
    );
}