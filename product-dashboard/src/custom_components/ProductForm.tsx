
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

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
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

  return (
    <form onSubmit={handleSubmit} className="product-form">

      <label>Product Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label>Price</label>
      <input
        type="number"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <label>Stock</label>
      <input
        type="number"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <label>Category</label>
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />

      <label>
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Active
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading
          ? "Submitting..."
          : initialValues
          ? "Update Product"
          : "Create Product"}
      </button>

    </form>
  );
}
