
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

  if (loading) return <p>Loading...</p>;

  if (error) return <p className="error">{error}</p>;

  if (!product) return <p>Product not found</p>;

  return (
    <div className="page-container">

      <h1>Edit Product</h1>

      <ProductForm
        initialValues={product}
        onSubmit={updateProduct}
      />

    </div>
  );
}
