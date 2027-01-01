
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

import { Product } from "@/types/product";

const API = "http://localhost:4000";

export default function CategoryPage() {
  const params = useParams();
  const category = decodeURIComponent(
    params.category as string
  );

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCategoryProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${API}/products/category/${encodeURIComponent(category)}`
        );

        setProducts(response.data.data);
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
          "Failed to load category products"
        );
      } finally {
        setLoading(false);
      }
    }

    loadCategoryProducts();
  }, [category]);

  if (loading) return <p>Loading...</p>;

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page-container">

      <h1>{category} Products</h1>

      <Link href="/products">Back to products</Link>

      {products.length === 0 ? (
        <p>No products in this category</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <h2>{product.name}</h2>
              <p>Price: ${Number(product.price).toFixed(2)}</p>
              <p>Stock: {product.stock}</p>
              <Link href={`/products/${product.id}`}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
