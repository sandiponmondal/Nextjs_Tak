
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
      setError(
        err.response?.data?.message || "Failed to load products"
      );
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

      const response = await axios.get(
        `${API}/products/search`,
        {
          params: { keyword },
        }
      );

      setProducts(response.data.data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Search failed"
      );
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
      setError(
        err.response?.data?.message || "Toggle failed"
      );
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
      setError(
        err.response?.data?.message || "Delete failed"
      );
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const categories = [...new Set(
    products.map((product) => product.category)
  )];

  return (
    <div className="page-container">

      <h1>All Products</h1>

      <Link href="/products/new">
        Add New Product
      </Link>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search product by name"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button onClick={searchProducts}>
          Search
        </button>
      </div>

      <h3>Categories</h3>

      <div className="category-links">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/products/category/${encodeURIComponent(category)}`}
          >
            {category}
          </Link>
        ))}
      </div>

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No products yet</p>
      )}

      {!loading && (
        <div className="product-grid">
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

    </div>
  );
}
