
import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function ProductCard({
  product,
  onToggle,
  onDelete,
}: ProductCardProps) {

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      <h2>{product.name}</h2>

      <p>
        <strong>Category:</strong> {product.category}
      </p>

      <p>
        <strong>Price:</strong> ${Number(product.price).toFixed(2)}
      </p>

      <p>
        <strong>Stock:</strong> {product.stock}
      </p>

      <p>
        <strong>Description:</strong>{" "}
        {product.description || "No description"}
      </p>

<div className="flex items-center gap-2 flex-wrap">


  <span
    className={`px-2 py-1 rounded-full text-xs font-semibold ${
      product.isActive
        ? "bg-green-100 text-green-700"
        : "bg-gray-200 text-gray-600"
    }`}
  >
    {product.isActive ? "Active" : "Inactive"}
  </span>


  {product.stock < 10 && (
    <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">
      Low stock
    </span>
  )}

</div>
      <div className="card-actions">

        <Link href={`/products/${product.id}`}>
          View Details
        </Link>

        <button className="bg-brand hover:bg-brand-dark text-white"
          onClick={() => onToggle(product.id)}
        >
          Toggle Active
        </button>

        <button 
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>

      </div>
    </div>
    );
}
