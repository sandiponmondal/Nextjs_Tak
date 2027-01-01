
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

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await onUpdate(
        Number(newPrice),
        Number(newStock)
      );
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

  return (
    <form onSubmit={handleSubmit} className="product-form">

      <h3>Update Price and Stock</h3>

      <label>Price</label>
      <input
        type="number"
        step="0.01"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
        required
      />

      <label>Stock</label>
      <input
        type="number"
        value={newStock}
        onChange={(e) => setNewStock(e.target.value)}
        required
      />

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Updating..." : "Update"}
      </button>

    </form>
  );
}
