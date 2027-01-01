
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

  if (loading) return <p>Loading...</p>;

  return (
    <div className="page-container">

      <h1 className="text-4xl font-bold text-blue-600">Product Inventory Dashboard</h1>

      <p>Manage your products in one place.</p>

      {error && <p className="error">{error}</p>}

      {!error && (
        <div className="stats-grid">

          <div className="stat-card">
            <h2>{totalProducts}</h2>
            <p>Total Products</p>
          </div>

          <div className="stat-card">
            <h2>{activeProducts}</h2>
            <p>Active Products</p>
          </div>

          <div className="stat-card">
            <h2>{totalStock}</h2>
            <p>Total Stock</p>
          </div>

        </div>
      )}

      <Link href="/products">
        Manage Products
      </Link>

    </div>
  );
}
