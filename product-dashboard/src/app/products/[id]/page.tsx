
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

      const response = await axios.get(
        `${API}/products/${id}`
      );

      setProduct(response.data.data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Product not found"
      );
    } finally {
      setLoading(false);
    }
  }

  async function updatePriceStock(
    price: number,
    stock: number
  ) {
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
      setError(
        err.response?.data?.message || "Toggle failed"
      );
    }
  }

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (error) return <p className="error">{error}</p>;

  if (!product) return <p>Product not found</p>;

  return (
    <div className="page-container">

      <h1>{product.name}</h1>

      <p>ID: {product.id}</p>
      <p>Description: {product.description || "No description"}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created: {product.createdAt}</p>
      <p>Updated: {product.updatedAt}</p>

      <button onClick={toggleActive}>
        Toggle Active
      </button>

      <Link href={`/products/${product.id}/edit`}>
        Edit Product
      </Link>

      <PriceStockForm
        price={product.price}
        stock={product.stock}
        onUpdate={updatePriceStock}
      />

      <Link href="/products">
        Back to products
      </Link>

    </div>
  );
}
