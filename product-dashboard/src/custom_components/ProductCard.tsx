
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
        <div className="product-card">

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

      <p>
        <strong>Status:</strong>{" "}
        {product.isActive ? "Active" : "Inactive"}
      </p>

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
