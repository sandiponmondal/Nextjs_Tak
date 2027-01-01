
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
    <div className="page-container">

      <h1>Add New Product</h1>

      <ProductForm onSubmit={createProduct} />

    </div>
  );
}
